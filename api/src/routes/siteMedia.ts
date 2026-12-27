import { createHash } from 'node:crypto';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { ReadableStream as NodeReadableStream } from 'node:stream/web';
import { Router, type RequestHandler } from 'express';
import { pool } from '../db.js';
import { requireAuth, allowRoles } from '../middleware/auth.js';
import { getStorage, storageRequest } from '../objectStorage.js';
import { siteMediaCatalog } from '../siteMediaCatalog.js';
import { siteImageKey, type SiteImageSlot, type SiteImageReplacement, type SiteImageOverrides } from '../siteMediaConfig.js';
import { readImage } from './gallery.js';
export const siteMedia = Router();
export const adminSiteMedia = Router();
const wrap = (handler: RequestHandler): RequestHandler =>
  (req,res,next) => { Promise.resolve(handler(req,res,next)).catch(next); };
const pathFor = (hash: string) => '/api/site-media/image/' + hash;
const keyFor = (hash: string) => 'website-images/' + hash + '.webp';
type ReplacementRow = {source:string;content_hash:string;alt:string|null;updated_at:Date};
function replacement(row: ReplacementRow): SiteImageReplacement {
  return {imagePath:pathFor(row.content_hash),alt:row.alt,updatedAt:row.updated_at.toISOString()};
}
async function currentOverrides() {
  const rows = (await pool.query<ReplacementRow>('SELECT * FROM site_image_replacements')).rows;
  const explicit = new Map(rows.map(r=>[r.source,replacement(r)]));
  const resolved = new Map(explicit);
  // Keep legacy static copies and their existing gallery IDs visually consistent.
  if(rows.length) {
    const aliases = (await pool.query<{id:string;source_path:string}>(`
      SELECT id,source_path FROM gallery_images
      WHERE removed_at IS NULL AND source_path IN (SELECT source FROM site_image_replacements)`)).rows;
    for(const row of aliases) {
      const key='/api/gallery/'+row.id+'/image';
      if(!resolved.has(key)) resolved.set(key,explicit.get(row.source_path)!);
    }
  }
  return {explicit,resolved};
}
async function slots(): Promise<SiteImageSlot[]> {
  const list=new Map(siteMediaCatalog.map(s=>[s.source,{...s}]));
  const gallery=(await pool.query<{id:string;title:string;image_alt:string;sections:string[]}>(`
    SELECT id,title,image_alt,ARRAY(SELECT section_id FROM gallery_placements WHERE image_id=gallery_images.id ORDER BY section_id) AS sections
    FROM gallery_images WHERE removed_at IS NULL ORDER BY created_at DESC,id`)).rows;
  for(const p of gallery) {
    const source='/api/gallery/'+p.id+'/image';
    list.set(source,{source,preview:source,title:p.title,group:'Gallery photos',uses:p.sections});
  }
  const blogs=(await pool.query<{title:string;slug:string;cover_image_url:string;blocks:unknown[]}>(`
    SELECT title,slug,cover_image_url,blocks FROM blogs WHERE status='PUBLISHED' AND (published_at IS NULL OR published_at<=NOW())`)).rows;
  function add(url:unknown, title:string, use:string) {
    if(typeof url!=='string'||url.length>2048||!(/^(https?:\/\/|\/(?!\/))/.test(url))) return;
    const source=siteImageKey(url);if(!source)return;
    const old=list.get(source);
    if(old) { list.set(source,{...old,uses:[...new Set([...old.uses,use])]});return; }
    list.set(source,{source,preview:url,title,group:'Blog images',uses:[use]});
  }
  for(const blog of blogs) {
    const use='Blog / '+blog.title;
    add(blog.cover_image_url,blog.title+' — cover',use);
    for(const raw of Array.isArray(blog.blocks)?blog.blocks:[]) {
      if(!raw||typeof raw!=='object')continue;
      const block=raw as {type?:string;url?:unknown;alt?:unknown;images?:unknown[]};
      if(block.type==='image')add(block.url,typeof block.alt==='string'&&block.alt?block.alt:blog.title+' — article photo',use);
      if(block.type==='gallery'&&Array.isArray(block.images))for(const photo of block.images) {
        if(!photo||typeof photo!=='object')continue;
        const entry=photo as {url?:unknown;alt?:unknown};
        add(entry.url,typeof entry.alt==='string'&&entry.alt?entry.alt:blog.title+' — gallery photo',use);
      }
    }
  }
  return [...list.values()];
}
siteMedia.get('/',wrap(async(_req,res)=>{
  const {resolved}=await currentOverrides();
  const overrides:SiteImageOverrides=Object.fromEntries(resolved);
  res.set('Cache-Control','no-store').json({overrides});
}));
siteMedia.get('/image/:hash',wrap(async(req,res)=>{
  const hash=String(req.params.hash);
  if(!/^[a-f0-9]{64}$/.test(hash)){res.sendStatus(404);return;}
  const storage=getStorage('media');if(!storage){res.sendStatus(503);return;}
  const object=await storageRequest(storage,keyFor(hash));
  if(!object.ok||!object.body){await object.body?.cancel();res.sendStatus(404);return;}
  const length=object.headers.get('content-length'),etag=object.headers.get('etag');
  if(etag&&req.headers['if-none-match']===etag){await object.body.cancel();res.status(304).end();return;}
  res.type('image/webp').set('X-Content-Type-Options','nosniff').set('Cache-Control','public, max-age=31536000, immutable');
  if(length)res.set('Content-Length',length);if(etag)res.set('ETag',etag);
  await pipeline(Readable.fromWeb(object.body as NodeReadableStream),res);
}));
adminSiteMedia.use(requireAuth,allowRoles('Content Editor'));
adminSiteMedia.use((_req,res,next)=>{res.set('Cache-Control','no-store');next();});
adminSiteMedia.get('/',wrap(async(_req,res)=>{
  const [list,{explicit,resolved}]=await Promise.all([slots(),currentOverrides()]);
  res.json({slots:list.map(s=>({...s,replacement:resolved.get(s.source),inherited:resolved.has(s.source)&&!explicit.has(s.source)}))});
}));
adminSiteMedia.put('/',wrap(async(req,res)=>{
  const source=typeof req.body?.source==='string'&&req.body.source.length<=2048?siteImageKey(req.body.source):'';
  const alt=req.body?.alt;
  const image=readImage(req.body?.dataUrl);
  if(!source||!image||(alt!==null&&alt!==undefined&&(typeof alt!=='string'||alt.length>300))){
    res.status(400).json({message:'Select a registered image, a valid optimized WebP and optional alt text (300 characters).'});return;
  }
  if(!(await slots()).some(s=>s.source===source)){res.status(404).json({message:'Image placement not found.'});return;}
  const storage=getStorage('media');if(!storage){res.status(503).json({message:'Media storage is unavailable.'});return;}
  const hash=createHash('sha256').update(image).digest('hex');
  const object=await storageRequest(storage,keyFor(hash),{bytes:image,mime:'image/webp'});await object.body?.cancel();
  const {rows}=await pool.query<ReplacementRow>(`INSERT INTO site_image_replacements(source,content_hash,alt) VALUES($1,$2,$3)
    ON CONFLICT(source) DO UPDATE SET content_hash=EXCLUDED.content_hash,alt=EXCLUDED.alt,updated_at=NOW() RETURNING *`,[source,hash,typeof alt==='string'?alt:null]);
  res.json({replacement:replacement(rows[0])});
}));
adminSiteMedia.delete('/',wrap(async(req,res)=>{
  const source=typeof req.body?.source==='string'&&req.body.source.length<=2048?siteImageKey(req.body.source):'';
  if(!source){res.status(400).json({message:'Choose an image to restore.'});return;}
  await pool.query('DELETE FROM site_image_replacements WHERE source=$1',[source]);
  res.sendStatus(204);
}));
