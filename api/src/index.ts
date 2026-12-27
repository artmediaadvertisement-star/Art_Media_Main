import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { initDatabase, pool } from './db.js';
import authRoutes from './routes/auth.js';
import { adminBlogRouter, publicBlogRouter } from './routes/blogs.js';
import teamRoutes from './routes/team.js';
import uploadRoutes, { publicMedia } from './routes/uploads.js';

import { adminGallery, gallery } from './routes/gallery.js';
import { adminSiteMedia, siteMedia } from './routes/siteMedia.js';
import { website } from './routes/website.js';
import { initGalleryLibrary, copyLegacyGalleryAssets } from './galleryLibrary.js';
import { startEmailWorker } from './mail.js';
import { getJwtSecret } from './middleware/auth.js';
getJwtSecret();
const app = express();
const PORT = Number(process.env.PORT || 4000);

const ALLOWED_ORIGINS = [
  'https://artmediaadvt.com',
  'https://www.artmediaadvt.com',
  'https://admin.artmediaadvt.com',
  'https://art-media-main.artmediaadvertisement.workers.dev',
  'https://art-media-admin.artmediaadvertisement.workers.dev',
  'http://localhost:3000',
  'http://localhost:5173',
];

app.use(
  cors({
    origin: ALLOWED_ORIGINS,
    credentials: true,
  })
);
app.use(express.json({ limit: '5mb' }));

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, db: 'connected' });
  } catch (err) {
    res.status(500).json({ ok: false, error: String(err) });
  }
});

app.use('/api/media', publicMedia);
app.use('/api/email-assets', express.static(fileURLToPath(new URL('../email-assets/', import.meta.url)), {
  index: false, maxAge: '1d', redirect: false,
}));
app.use('/api/site-media', siteMedia);
app.use('/api/admin/site-media', adminSiteMedia);
app.use('/api/gallery', gallery);
app.use('/api/admin/gallery', adminGallery);
app.use('/api', (_req,res,next)=>{res.setHeader('Cache-Control','no-store');next();}, website);
app.use('/api/auth', authRoutes);
app.use('/api/blogs', publicBlogRouter);
app.use('/api/admin/team', teamRoutes);
app.use('/api/admin/blogs', adminBlogRouter);
app.use('/api/admin/uploads', uploadRoutes);

app.use((err:unknown,_req:express.Request,res:express.Response,_next:express.NextFunction)=>{
  const status=(err as {status?:number})?.status;
  res.status(status && status>=400 && status<=599 ? status : 500).json({message:'The request could not be completed.'});
});

initDatabase()
  .then(async () => {
    await initGalleryLibrary();
    let copying=false;
    const copy=async()=>{if(copying)return;copying=true;try{await copyLegacyGalleryAssets();}catch{console.warn('Gallery asset copy will retry.');}finally{copying=false;}};
    void copy();
    setInterval(copy, 15*60*1000).unref();
    startEmailWorker();
    app.listen(PORT, () => {
      console.log(`Art Media API listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  });

