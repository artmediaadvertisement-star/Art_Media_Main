import { gallerySections } from './galleryConfig.js';
import { gallerySeedV2 } from './gallerySeedV2.js';
import { gallerySeed } from './gallerySeed.js';
import { classifyProject, isTransitMedia } from './galleryClassification.js';
import { pool } from './db.js';
import { getStorage, storageRequest } from './objectStorage.js';
import { createHash } from 'node:crypto';

export const legacyOrigin = 'https://art-media-main.artmediaadvertisement.workers.dev';
export const sectionIds = new Set(gallerySections.map(s => s.id));
const projectSlug = (s:string) => s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export type LegacyImage = {id:string; title:string; summary:string; industry:string; category:string; categoryLabel:string; services:string[]};
export function legacySections(p:LegacyImage) {
  const sections = ['projects:'+projectSlug(classifyProject(p))];
  if (isTransitMedia(p)) sections.push('projects:transit-media');
  const text = p.categoryLabel+' '+p.title+' '+p.summary;
  if (p.services.includes('outdoor-media') || p.services.includes('static-billboards') || p.services.includes('digital-billboards')) {
    sections.push('outdoor-media:'+(/illuminated|digital|led|screen/i.test(p.categoryLabel)?'digital':'static'));
  }
  const patterns: [string,RegExp][] = [
    ['transit-media:bqs',/bus shelter|queue shelter|\bbqs\b/i],['transit-media:in-flight-media',/flight|aircraft|cabin|seatback/i],
    ['transit-media:mumbai-metro-trains',/metro train/i],['transit-media:metro-station-branding',/metro station/i],
    ['transit-media:local-trains',/local train/i],['transit-media:railway-station',/railway station|platform board/i],
    ['transit-media:bus-branding',/bus wrap|bus branding|bus fleet/i],['transit-media:toll-booth',/toll/i],
    ['transit-media:uber-cabs-branding',/uber|cab branding/i],['transit-media:airport-media',/airport/i],
    ['indoor-media:elevator-lift-lobby',/elevator|lift lobby/i],['indoor-media:digital-standees-lobbies',/standee|lobby/i],
    ['indoor-media:mall-atriums',/mall|atrium/i],['indoor-media:multiplex-cinema',/multiplex|cinema/i],
    ['indoor-media:food-courts-retail',/food court|retail concourse/i],
  ];
  for(const [section,pattern] of patterns) if(p.services.includes(section.split(':')[0]) && pattern.test(text)) sections.push(section);
  if(p.services.includes('entertainment')) sections.push('entertainment:showcases');
  if(p.services.includes('events')||p.services.includes('events-entertainment')) sections.push('events-entertainment:showcases');
  if(p.services.includes('exhibitions-conferences')) sections.push('exhibitions-conferences:'+(/conference|summit|conclave/i.test(text)?'conferences':'exhibitions'));
  return [...new Set(sections)].filter(s=>sectionIds.has(s));
}
export async function initGalleryLibrary() {
  const db=await pool.connect();
  try {
    await db.query('BEGIN');
    await db.query('SELECT pg_advisory_xact_lock(72509817)');
    for(const [order,s] of gallerySections.entries()) await db.query('INSERT INTO gallery_sections(id,group_key,label,sort_order) VALUES($1,$2,$3,$4) ON CONFLICT(id) DO UPDATE SET sort_order=EXCLUDED.sort_order',[s.id,s.group,s.label,order]);
    const old=await db.query<LegacyImage & {createdAt:Date}>('SELECT id,title,summary,industry,category,category_label AS "categoryLabel",services,created_at AS "createdAt" FROM gallery_images WHERE NOT placements_initialized AND removed_at IS NULL');
    for(const p of old.rows){
      for(const s of legacySections(p)) await db.query('INSERT INTO gallery_placements(section_id,image_id,position_at) VALUES($1,$2,$3) ON CONFLICT DO NOTHING',[s,p.id,p.createdAt]);
      await db.query('UPDATE gallery_images SET placements_initialized=true WHERE id=$1',[p.id]);
    }
    for(const [migration,seed] of [['static-library-v1',gallerySeed],['frontend-galleries-v2',gallerySeedV2]] as const){
    const {rowCount}=await db.query('INSERT INTO gallery_migrations(id) VALUES($1) ON CONFLICT DO NOTHING',[migration]);
    if(rowCount){
      if(migration==='frontend-galleries-v2'){
        await db.query("UPDATE gallery_sections SET label='OOH (Static Billboards)' WHERE id='outdoor-media:static' AND label='Static Billboards'");
        await db.query("UPDATE gallery_sections SET label='DOOH (Digital Billboards)' WHERE id='outdoor-media:digital' AND label='Digital Billboards'");
      }
      let ordinal=0;
      for(const p of seed){
        const date=new Date(Date.UTC(2000,0,1)-ordinal++*1000);
        await db.query(`INSERT INTO gallery_images(id,content_hash,title,image_alt,summary,category,category_label,industry,services,created_at,source_path,stored,award_year,award_label,placements_initialized)
           VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,false,$12,$13,true) ON CONFLICT(content_hash) DO NOTHING`,[p.id,p.hash,p.title,p.imageAlt,p.summary,p.category,p.categoryLabel,p.industry,p.services,date,p.sourcePath,p.awardYear,p.awardLabel]);
        const existing=await db.query('SELECT id FROM gallery_images WHERE content_hash=$1 AND removed_at IS NULL',[p.hash]);
        if(!existing.rows.length) continue;
        for(const placement of p.placements){
          await db.query('INSERT INTO gallery_placements(section_id,image_id,position_at) VALUES($1,$2,$3) ON CONFLICT DO NOTHING',[placement.section,existing.rows[0].id,date]);
          if(placement.cover) await db.query('UPDATE gallery_placements SET is_cover=true WHERE section_id=$1 AND image_id=$2 AND NOT EXISTS(SELECT 1 FROM gallery_placements WHERE section_id=$1 AND is_cover)',[placement.section,existing.rows[0].id]);
        }
      }
    }
    }
    await db.query('COMMIT');
  } catch(e){await db.query('ROLLBACK');throw e;}finally{db.release();}
}
// Copy verified, pre-existing WebP bytes from the known public site to the configured bucket.
// Leave the original public URLs usable if storage is temporarily unavailable; retry on restart.
export async function copyLegacyGalleryAssets() {
  const storage=getStorage('media');
  if(!storage || storage.endpoint.hostname.endsWith('.invalid')) return;
  const {rows}=await pool.query<{id:string;source_path:string;content_hash:string}>('SELECT id,source_path,content_hash FROM gallery_images WHERE source_path IS NOT NULL AND NOT stored AND removed_at IS NULL');
  let copied=0;
  for(const p of rows){
    try{
      const response=await fetch(legacyOrigin+p.source_path,{redirect:'error',signal:AbortSignal.timeout(15000)});
      if(!response.ok) continue;
      const bytes=Buffer.from(await response.arrayBuffer());
      if(bytes.length>5*1024*1024 || createHash('sha256').update(bytes).digest('hex')!==p.content_hash) continue;
      const db=await pool.connect();
      try{
        await db.query('BEGIN');
        await db.query('SELECT pg_advisory_xact_lock(hashtextextended($1,0))',[p.content_hash]);
        const row=await db.query('SELECT id FROM gallery_images WHERE id=$1 AND removed_at IS NULL AND NOT stored',[p.id]);
        if(row.rowCount){await storageRequest(storage,'gallery/'+p.id+'.webp',{bytes,mime:'image/webp'});await db.query('UPDATE gallery_images SET stored=true WHERE id=$1',[p.id]);copied++;}
        await db.query('COMMIT');
      }catch(e){await db.query('ROLLBACK');throw e;}finally{db.release();}
    }catch{console.warn('Gallery asset copy will be retried:',p.id);}
  }
  console.log('Gallery legacy asset copy:',copied,'of',rows.length);
}
