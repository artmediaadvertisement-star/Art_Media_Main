import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { initDatabase, pool } from './db.js';
import authRoutes from './routes/auth.js';
import { adminBlogRouter, publicBlogRouter } from './routes/blogs.js';
import teamRoutes from './routes/team.js';
import uploadRoutes from './routes/uploads.js';

const app = express();
const PORT = Number(process.env.PORT || 4000);

const ALLOWED_ORIGINS = [
  'https://artmediaadvt.com',
  'https://www.artmediaadvt.com',
  'https://admin.artmediaadvt.com',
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

app.use('/api/auth', authRoutes);
app.use('/api/blogs', publicBlogRouter);
app.use('/api/admin/team', teamRoutes);
app.use('/api/admin/blogs', adminBlogRouter);
app.use('/api/admin/uploads', uploadRoutes);

initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Art Media API listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  });
