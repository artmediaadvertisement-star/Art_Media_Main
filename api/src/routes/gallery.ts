import { createHash } from 'node:crypto';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { ReadableStream as NodeReadableStream } from 'node:stream/web';
import { Router, type Request, type RequestHandler } from 'express';
import { pool } from '../db.js';
import type { PoolClient } from 'pg';
import { allowRoles, requireAuth } from '../middleware/auth.js';
import { gallerySections, galleryGroups } from '../galleryConfig.js';
import { legacySections, legacyOrigin } from '../galleryLibrary.js';
import { getStorage, storageRequest } from '../objectStorage.js';

export const gallery = Router();
export const adminGallery = Router();

const maxImageBytes = 3 * 1024 * 1024;
const validId = /^[a-z0-9]+(?:-[a-z0-9]+)*-[a-f0-9]{16}$/;
const categories = new Set(['roadside', 'transit', 'street', 'indoor', 'digital', 'events', 'podcasts']);
const serviceIds = new Set([
  'outdoor-media', 'indoor-media', 'transit-media', 'digital-marketing', 'events-entertainment',
  'events', 'entertainment', 'exhibitions-conferences', 'digital-billboards', 'static-billboards', 'airport-advertising',
  'street-furniture', 'event-management', 'celebrity-management',
]);
const fields = `id, title, image_alt AS "imageAlt", summary, category, category_label AS "categoryLabel",
  industry, services, has_thumbnail AS "hasThumbnail", award_year AS "awardYear", award_label AS "awardLabel", created_at AS "createdAt", (removed_at IS NOT NULL) AS removing`;
const wrap = (handler: RequestHandler): RequestHandler =>
  (req, res, next) => { Promise.resolve(handler(req, res, next)).catch(next); };

type GalleryRow = Record<string, unknown> & {id:string;placements?: {section:string;positionAt:string;isCover:boolean}[]};
function toGalleryItem(row: GalleryRow): GalleryRow & {imagePath:string} {
  return { ...row, imagePath: `/api/gallery/${row.id}/image`, ...(row.hasThumbnail?{thumbnailPath:`/api/gallery/${row.id}/thumbnail`}:{}) };
}

function clean(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export function readImage(dataUrl: unknown): Buffer | null {
  const match = /^data:image\/webp;base64,([a-z0-9+/]+={0,2})$/i.exec(clean(dataUrl));
  if (!match) return null;
  const bytes = Buffer.from(match[1], 'base64');
  if (bytes.length < 20 || bytes.length > maxImageBytes ||
      bytes.toString('ascii', 0, 4) !== 'RIFF' ||
      bytes.readUInt32LE(4) !== bytes.length - 8 ||
      bytes.toString('ascii', 8, 12) !== 'WEBP' ||
      !['VP8 ', 'VP8L', 'VP8X'].includes(bytes.toString('ascii', 12, 16)) ||
      bytes.readUInt32LE(16) > bytes.length - 20) return null;
  return bytes;
}

function readDetails(body: Request['body']) {
  const title = clean(body?.title);
  const imageAlt = clean(body?.imageAlt);
  const summary = clean(body?.summary);
  const category = clean(body?.category);
  const categoryLabel = clean(body?.categoryLabel);
  const industry = clean(body?.industry);
  const services: unknown[] = Array.isArray(body?.services) ? body.services : [];
  if (!title || title.length > 150 || !imageAlt || imageAlt.length > 300 ||
      summary.length > 600 || !categories.has(category) || !categoryLabel || categoryLabel.length > 100 ||
      industry.length > 100 || services.length > serviceIds.size ||
      services.some(value => typeof value !== 'string' || !serviceIds.has(value))) return null;
  const awardYear=clean(body?.awardYear), awardLabel=clean(body?.awardLabel);
  if (awardYear && !/^(?:[12]\d{3}|Archive)$/.test(awardYear) || awardLabel.length>100) return null;
  return { title, imageAlt, summary, category, categoryLabel, industry, services: [...new Set(services)] as string[], awardYear, awardLabel };
}

function objectKey(id: string): string {
  return `gallery/${id}.webp`;
}

type SectionRow={id:string;group:string;label:string;archived:boolean;sortOrder:number};
const sectionFields='id, group_key AS "group", label, (archived_at IS NOT NULL) AS archived, sort_order AS "sortOrder"';
async function getSections(includeArchived=false, group='') {
  const {rows}=await pool.query<SectionRow>(`SELECT ${sectionFields} FROM gallery_sections WHERE ($1 OR archived_at IS NULL) AND ($2='' OR group_key=$2) ORDER BY sort_order,id`,[includeArchived,group]);
  return rows.map(s=>{
    const defaults=gallerySections.find(x=>x.id===s.id)??gallerySections.find(x=>x.group===s.group);
    return {...s,category:defaults?.category??'roadside',service:defaults?.service??''};
  });
}
function requestedSections(value: unknown): string[] | null {
  if (!Array.isArray(value) || value.length>200 || value.some(v=>typeof v!=='string'||v.length>120)) return null;
  return [...new Set(value as string[])];
}
async function activeTargets(db: PoolClient, ids:string[]) {
  const {rows}=await db.query<{id:string}>('SELECT id FROM gallery_sections WHERE id=ANY($1::text[]) AND archived_at IS NULL',[ids]);
  return rows.map(r=>r.id);
}
const placementFields = `COALESCE((SELECT json_agg(json_build_object('section',section_id,'positionAt',position_at,'isCover',is_cover) ORDER BY section_id)
  FROM gallery_placements WHERE image_id=gallery_images.id),'[]'::json) AS placements`;
async function allImages(includeRemoved=false) {
  const {rows}=await pool.query(`SELECT ${fields}, ${placementFields}, stored FROM gallery_images
    WHERE ($1 OR removed_at IS NULL) ORDER BY created_at DESC,id`,[includeRemoved]);
  return rows.map(toGalleryItem);
}
gallery.get('/sections', wrap(async (req,res)=>{
  const group=clean(req.query.group);
  const images=await allImages();
  const sections=(await getSections(false,group)).map(s=>{
    const items=images.filter(image=>(image.placements as {section:string}[]).some(p=>p.section===s.id)).map(image=>{
      const placement=(image.placements as {section:string;positionAt:string;isCover:boolean}[]).find(p=>p.section===s.id)!;
      return {...image,positionAt:placement.positionAt,isCover:placement.isCover};
    }).sort((a,b)=>Date.parse(b.positionAt)-Date.parse(a.positionAt)||String(a.id).localeCompare(String(b.id)));
    return {...s,images:items,coverId:items.find(i=>i.isCover)?.id??items[0]?.id??null};
  });
  res.set('Cache-Control','no-store').json({sections});
}));
gallery.get('/', wrap(async (req,res)=>{
  const service=clean(req.query.service);
  const section=clean(req.query.section);
  if(service&&!serviceIds.has(service)||section&&!(await pool.query('SELECT 1 FROM gallery_sections WHERE id=$1 AND archived_at IS NULL',[section])).rowCount){res.status(400).json({message:'Unknown gallery.'});return;}
  const {rows}=await pool.query(`SELECT ${fields},${placementFields} FROM gallery_images WHERE removed_at IS NULL
    AND ($1='' OR $1=ANY(services)) AND ($2='' AND source_path IS NULL OR $2<>'' AND EXISTS(SELECT 1 FROM gallery_placements WHERE image_id=gallery_images.id AND section_id=$2))
    AND EXISTS(SELECT 1 FROM gallery_placements p JOIN gallery_sections s ON s.id=p.section_id WHERE p.image_id=gallery_images.id AND s.archived_at IS NULL AND ($2='' OR p.section_id=$2))
    ORDER BY COALESCE((SELECT position_at FROM gallery_placements WHERE image_id=gallery_images.id AND section_id=$2),created_at) DESC,id`,[service,section]);
  res.set('Cache-Control','no-store').json({images:rows.map(toGalleryItem)});
}));
gallery.get('/:id/:variant(image|thumbnail)', wrap(async (req, res) => {
  const id = String(req.params.id);
  if (id.length > 100 || !validId.test(id)) {
    res.sendStatus(404);
    return;
  }
  const { rows } = await pool.query(`SELECT stored,source_path,has_thumbnail,(SELECT content_hash FROM site_image_replacements WHERE source='/api/gallery/'||gallery_images.id||'/image' OR source=gallery_images.source_path ORDER BY (source='/api/gallery/'||gallery_images.id||'/image') DESC LIMIT 1) AS override_hash FROM gallery_images WHERE id=$1 AND removed_at IS NULL`,[id]);
  if (!rows.length) {
    res.sendStatus(404);
    return;
  }
  if(req.query.original!=='1'&&rows[0].override_hash){res.set('Cache-Control','no-store').redirect(302,'/api/site-media/image/'+rows[0].override_hash);return;}
  if (!rows[0].stored && rows[0].source_path) {res.set('Cache-Control','no-store').redirect(302,legacyOrigin+rows[0].source_path);return;}
  const storage = getStorage('media');
  if (!storage) {
    res.sendStatus(503);
    return;
  }
  const object = await storageRequest(storage, req.params.variant==='thumbnail'&&rows[0].has_thumbnail?'gallery/'+id+'-thumb.webp':objectKey(id));
  if (!object.ok || !object.body) {
    await object.body?.cancel();
    res.sendStatus(404);
    return;
  }
  const contentLength = object.headers.get('content-length');
  const etag = object.headers.get('etag');
  if (etag && req.headers['if-none-match'] === etag) {
    await object.body.cancel();
    res.status(304).end();
    return;
  }
  res
    .type('image/webp')
    .set('X-Content-Type-Options', 'nosniff')
    .set('Cache-Control', 'public, max-age=300');
  if (contentLength) res.set('Content-Length', contentLength);
  if (etag) res.set('ETag', etag);
  await pipeline(Readable.fromWeb(object.body as NodeReadableStream), res);
}));

adminGallery.use(requireAuth, allowRoles('Content Editor'));
adminGallery.use((_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

adminGallery.get('/', wrap(async (_req,res)=>{res.json({images:await allImages(true),sections:await getSections(true)});}));
// Sections are archived, not deleted: shared media, cover and ordering are retained.
adminGallery.post('/sections',wrap(async(req,res)=>{
  const group=clean(req.body?.group), label=clean(req.body?.label);
  if(!Object.hasOwn(galleryGroups,group)||!label||label.length>100||label.toLowerCase()==='all'){res.status(400).json({message:'Choose a website group and a gallery name (1-100 characters).'});return;}
  const slug=label.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,72).replace(/-$/,'');
  if(!slug){res.status(400).json({message:'Use a gallery name containing letters or numbers.'});return;}
  const id=group+':'+slug;
  const db=await pool.connect();
  try {
    await db.query('BEGIN');await db.query('SELECT pg_advisory_xact_lock(72509818)');
    const duplicate=await db.query('SELECT 1 FROM gallery_sections WHERE id=$1 OR (group_key=$2 AND lower(label)=lower($3))',[id,group,label]);
    if(duplicate.rowCount){await db.query('ROLLBACK');res.status(409).json({message:'A gallery with this name already exists. Restore it if archived.'});return;}
    const count=await db.query('SELECT COUNT(*)::int AS total FROM gallery_sections WHERE group_key=$1',[group]);
    if(count.rows[0].total>=100){await db.query('ROLLBACK');res.status(409).json({message:'This website group has reached 100 galleries.'});return;}
    await db.query('INSERT INTO gallery_sections(id,group_key,label,sort_order) VALUES($1,$2,$3,(SELECT COALESCE(MAX(sort_order),999)+1 FROM gallery_sections WHERE group_key=$2))',[id,group,label]);
    const defaults=gallerySections.find(s=>s.group===group);
    await db.query('COMMIT');
    res.status(201).json({section:{id,group,label,archived:false,category:defaults?.category??'roadside',service:defaults?.service??''}});
  }catch(e){await db.query('ROLLBACK');throw e;}finally{db.release();}
}));
adminGallery.patch('/sections/:id',wrap(async(req,res)=>{
  const id=String(req.params.id);const action=clean(req.body?.action);
  if(action!=='archive'&&action!=='restore'){res.status(400).json({message:'Choose archive or restore.'});return;}
  const db=await pool.connect();
  try{
    await db.query('BEGIN');await db.query('SELECT pg_advisory_xact_lock(72509818)');
    const result=await db.query('UPDATE gallery_sections SET archived_at=CASE WHEN $2 THEN COALESCE(archived_at,NOW()) ELSE NULL END WHERE id=$1',[id,action==='archive']);
    await db.query('COMMIT');
    if(!result.rowCount){res.sendStatus(404);return;}res.sendStatus(204);
  }catch(e){await db.query('ROLLBACK');throw e;}finally{db.release();}
}));
adminGallery.post('/', wrap(async(req,res)=>{
  const image=readImage(req.body?.dataUrl), details=readDetails(req.body);
  const thumbnail=req.body?.thumbnailDataUrl?readImage(req.body.thumbnailDataUrl):null;
  const explicit=req.body?.sections===undefined?undefined:requestedSections(req.body.sections);
  if(!image||!details||explicit===null||explicit?.length===0||(req.body?.thumbnailDataUrl&&(!thumbnail||thumbnail.length>150*1024))){res.status(400).json({message:'Choose a valid optimized WebP and gallery details.'});return;}
  const hash=createHash('sha256').update(image).digest('hex');
  const stem=details.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,72).replace(/^-|-$/g,'');
  let id=`${stem||'placement'}-${hash.slice(0,16)}`;
  let targets=explicit??legacySections({...details,id});
  if(targets.some(s=>s.startsWith('awards:'))&&(!details.awardYear||!details.awardLabel)){res.status(400).json({message:'Award year and honour label are required.'});return;}
  const storage=getStorage('media');
  const db=await pool.connect();
  try{
    await db.query('BEGIN');
    await db.query('SELECT pg_advisory_xact_lock(hashtextextended($1,0))',[hash]);
    await db.query('SELECT pg_advisory_xact_lock(72509818)');
    const validTargets=await activeTargets(db,targets);
    if(explicit&&validTargets.length!==targets.length){await db.query('ROLLBACK');res.status(400).json({message:'Choose active galleries only.'});return;}
    targets=validTargets;
    const existing=await db.query('SELECT id,removed_at,award_year,award_label FROM gallery_images WHERE content_hash=$1',[hash]);
    if(existing.rowCount){
      if(existing.rows[0].removed_at){await db.query('ROLLBACK');res.status(409).json({message:'Restore the archived image before reusing it.'});return;}
      id=existing.rows[0].id;
      if(targets.some(s=>s.startsWith('awards:'))&&(!existing.rows[0].award_year||!existing.rows[0].award_label)){
        await db.query('UPDATE gallery_images SET award_year=$2,award_label=$3 WHERE id=$1',[id,details.awardYear,details.awardLabel]);
      }
    }else{
      if(!storage){await db.query('ROLLBACK');res.status(503).json({message:'Gallery storage is unavailable.'});return;}
      await storageRequest(storage,objectKey(id),{bytes:image,mime:'image/webp'});
      if(thumbnail)await storageRequest(storage,'gallery/'+id+'-thumb.webp',{bytes:thumbnail,mime:'image/webp'});
      await db.query(`INSERT INTO gallery_images(id,content_hash,title,image_alt,summary,category,category_label,industry,services,award_year,award_label,placements_initialized,has_thumbnail)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,true,$12)`,[id,hash,details.title,details.imageAlt,details.summary,details.category,details.categoryLabel,details.industry,details.services,details.awardYear,details.awardLabel,Boolean(thumbnail)]);
    }
    for(const s of targets)await db.query('INSERT INTO gallery_placements(section_id,image_id) VALUES($1,$2) ON CONFLICT DO NOTHING',[s,id]);
    const {rows}=await db.query(`SELECT ${fields},${placementFields} FROM gallery_images WHERE id=$1`,[id]);
    await db.query('COMMIT');res.status(existing.rowCount?200:201).json({image:toGalleryItem(rows[0])});
  }catch(e){await db.query('ROLLBACK');throw e;}finally{db.release();}
}));
adminGallery.patch('/:id',wrap(async(req,res)=>{
  const id=String(req.params.id), body=req.body??{};
  const db=await pool.connect();
  try{
    await db.query('BEGIN');
    // Serialize covers and assignment changes, including edits by concurrent admins.
    await db.query('SELECT pg_advisory_xact_lock(72509818)');
    const {rows}=await db.query('SELECT id,removed_at,award_year,award_label FROM gallery_images WHERE id=$1 FOR UPDATE',[id]);
    if(!rows.length){await db.query('ROLLBACK');res.sendStatus(404);return;}
    if(body.action==='restore'){await db.query('UPDATE gallery_images SET removed_at=NULL WHERE id=$1',[id]);}
    else if(rows[0].removed_at){await db.query('ROLLBACK');res.sendStatus(409);return;}
    else if(body.action==='cover'||body.action==='move-top'||body.action==='unassign'){
      const section=clean(body.section);
      if(!(await activeTargets(db,[section])).length){await db.query('ROLLBACK');res.sendStatus(400);return;}
      const present=await db.query('SELECT 1 FROM gallery_placements WHERE image_id=$1 AND section_id=$2',[id,section]);
      if(!present.rowCount){await db.query('ROLLBACK');res.sendStatus(404);return;}
      if(body.action==='cover'){
        await db.query('UPDATE gallery_placements SET is_cover=false WHERE section_id=$1',[section]);
        if(body.enabled!==false)await db.query('UPDATE gallery_placements SET is_cover=true WHERE section_id=$1 AND image_id=$2',[section,id]);
      }else if(body.action==='move-top')await db.query('UPDATE gallery_placements SET position_at=clock_timestamp() WHERE section_id=$1 AND image_id=$2',[section,id]);
      else await db.query('DELETE FROM gallery_placements WHERE section_id=$1 AND image_id=$2',[section,id]);
    }else{
      const details=readDetails(body);
      const targets=body.sections===undefined?undefined:requestedSections(body.sections);
      if(!details||targets===null||(targets&&((await activeTargets(db,targets)).length!==targets.length))||(targets?.some(s=>s.startsWith('awards:'))&&(!details.awardYear||!details.awardLabel))){await db.query('ROLLBACK');res.status(400).json({message:'Check gallery details and award fields.'});return;}
      await db.query(`UPDATE gallery_images SET title=$2,image_alt=$3,summary=$4,category=$5,category_label=$6,industry=$7,services=$8,award_year=$9,award_label=$10 WHERE id=$1`,[id,details.title,details.imageAlt,details.summary,details.category,details.categoryLabel,details.industry,details.services,details.awardYear,details.awardLabel]);
      if(targets){await db.query('DELETE FROM gallery_placements WHERE image_id=$1 AND NOT(section_id=ANY($2::text[])) AND section_id IN (SELECT id FROM gallery_sections WHERE archived_at IS NULL)',[id,targets]);for(const s of targets)await db.query('INSERT INTO gallery_placements(section_id,image_id) VALUES($1,$2) ON CONFLICT DO NOTHING',[s,id]);}
    }
    const result=await db.query(`SELECT ${fields},${placementFields} FROM gallery_images WHERE id=$1`,[id]);
    await db.query('COMMIT');res.json({image:toGalleryItem(result.rows[0])});
  }catch(e){await db.query('ROLLBACK');throw e;}finally{db.release();}
}));
// Archive instead of physically deleting shared or migrated media; can be restored.
adminGallery.delete('/:id',wrap(async(req,res)=>{
  await pool.query('UPDATE gallery_images SET removed_at=COALESCE(removed_at,NOW()) WHERE id=$1',[String(req.params.id)]);
  res.sendStatus(204);
}));
