import { Router } from 'express';
import { pool } from '../db.js';
import { requireAuth, allowRoles } from '../middleware/auth.js';

interface BlogRow {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  cover_image_url: string;
  cover_caption: string;
  category: string;
  tags: string[];
  author_name: string;
  reading_time_min: number;
  status: 'DRAFT' | 'SCHEDULED' | 'PUBLISHED';
  is_featured: boolean;
  seo_title: string;
  seo_description: string;
  published_at: string | null;
  views: number;
  blocks: unknown[];
  created_at: string;
  updated_at: string;
}

function mapBlogRow(r: BlogRow) {
  return {
    id: String(r.id),
    title: r.title,
    slug: r.slug,
    excerpt: r.excerpt,
    coverImageUrl: r.cover_image_url,
    coverCaption: r.cover_caption,
    category: r.category,
    tags: Array.isArray(r.tags) ? r.tags : [],
    authorName: r.author_name,
    readingTimeMin: r.reading_time_min,
    status: r.status,
    isFeatured: r.is_featured,
    seoTitle: r.seo_title,
    seoDescription: r.seo_description,
    publishedAt: r.published_at,
    views: r.views,
    blocks: Array.isArray(r.blocks) ? r.blocks : [],
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
}

function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export const publicBlogRouter = Router();
export const adminBlogRouter = Router();

// Public routes (only PUBLISHED posts)
publicBlogRouter.get('/', async (_req, res) => {
  try {
    const { rows } = await pool.query<BlogRow>(
      `SELECT * FROM blogs
       WHERE status = 'PUBLISHED' AND (published_at IS NULL OR published_at<=now())
       ORDER BY COALESCE(published_at, created_at) DESC`
    );
    res.json({ blogs: rows.map(mapBlogRow) });
  } catch (err) {
    console.error('Public list blogs error:', err);
    res.status(500).json({ error: 'Failed to load published blogs.' });
  }
});

publicBlogRouter.get('/:slug', async (req, res) => {
  try {
    const slug = String(req.params.slug || '').trim();
    const { rows } = await pool.query<BlogRow>(
      `UPDATE blogs
       SET views = views + 1
       WHERE slug = $1 AND status = 'PUBLISHED' AND (published_at IS NULL OR published_at<=now())
       RETURNING *`,
      [slug]
    );
    if (rows.length === 0) {
      res.status(404).json({ error: 'Article not found.' });
      return;
    }
    res.json({ blog: mapBlogRow(rows[0]) });
  } catch (err) {
    console.error('Public get blog error:', err);
    res.status(500).json({ error: 'Failed to load article.' });
  }
});

// Admin routes
adminBlogRouter.use(requireAuth, allowRoles('Content Editor'));

adminBlogRouter.get('/', async (req, res) => {
  try {
    const search = String(req.query.search ?? '').trim();
    const status = String(req.query.status ?? '').trim();
    const category = String(req.query.category ?? '').trim();

    const conditions: string[] = [];
    const params: unknown[] = [];

    if (search) {
      params.push(`%${search}%`);
      conditions.push(`(title ILIKE $${params.length} OR slug ILIKE $${params.length} OR excerpt ILIKE $${params.length})`);
    }
    if (status && status !== 'ALL') {
      params.push(status);
      conditions.push(`status = $${params.length}`);
    }
    if (category && category !== 'ALL') {
      params.push(category);
      conditions.push(`category = $${params.length}`);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const { rows } = await pool.query<BlogRow>(
      `SELECT * FROM blogs ${where} ORDER BY updated_at DESC`,
      params
    );

    res.json({ blogs: rows.map(mapBlogRow) });
  } catch (err) {
    console.error('Admin list blogs error:', err);
    res.status(500).json({ error: 'Failed to load blogs.' });
  }
});

adminBlogRouter.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid blog ID.' });
      return;
    }
    const { rows } = await pool.query<BlogRow>(
      'SELECT * FROM blogs WHERE id = $1',
      [id]
    );
    if (rows.length === 0) {
      res.status(404).json({ error: 'Blog post not found.' });
      return;
    }
    res.json({ blog: mapBlogRow(rows[0]) });
  } catch (err) {
    console.error('Admin get blog error:', err);
    res.status(500).json({ error: 'Failed to load blog post.' });
  }
});

adminBlogRouter.post('/', async (req, res) => {
  try {
    const title = String(req.body?.title ?? '').trim() || 'Untitled Article';
    const rawSlug = String(req.body?.slug ?? title);
    const baseSlug = sanitizeSlug(rawSlug) || `article-${Date.now()}`;

    const existing = await pool.query('SELECT id FROM blogs WHERE slug = $1', [
      baseSlug,
    ]);
    const finalSlug =
      existing.rows.length > 0 ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const status = (req.body?.status as string) || 'DRAFT';
    const publishedAt =
      req.body?.publishedAt ??
      (status === 'PUBLISHED' ? new Date().toISOString() : null);

    const { rows } = await pool.query<BlogRow>(
      `INSERT INTO blogs (
        title, slug, excerpt, cover_image_url, cover_caption, category, tags,
        author_name, reading_time_min, status, is_featured, seo_title, seo_description,
        published_at, blocks
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8, $9, $10, $11, $12, $13, $14, $15::jsonb)
      RETURNING *`,
      [
        title,
        finalSlug,
        String(req.body?.excerpt ?? ''),
        String(req.body?.coverImageUrl ?? ''),
        String(req.body?.coverCaption ?? ''),
        String(req.body?.category ?? 'Outdoor (OOH)'),
        JSON.stringify(Array.isArray(req.body?.tags) ? req.body.tags : []),
        String(req.body?.authorName ?? req.adminUser?.name ?? 'Art Media Editorial'),
        Number(req.body?.readingTimeMin ?? 1),
        status,
        Boolean(req.body?.isFeatured),
        String(req.body?.seoTitle ?? ''),
        String(req.body?.seoDescription ?? ''),
        publishedAt,
        JSON.stringify(Array.isArray(req.body?.blocks) ? req.body.blocks : []),
      ]
    );

    res.status(201).json({ blog: mapBlogRow(rows[0]) });
  } catch (err) {
    console.error('Create blog error:', err);
    res.status(500).json({ error: 'Failed to create blog post.' });
  }
});

adminBlogRouter.put('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid blog ID.' });
      return;
    }

    const title = String(req.body?.title ?? '').trim() || 'Untitled Article';
    const slug = sanitizeSlug(String(req.body?.slug ?? title)) || `article-${id}`;
    const status = (req.body?.status as string) || 'DRAFT';
    const publishedAt =
      req.body?.publishedAt ??
      (status === 'PUBLISHED' ? new Date().toISOString() : null);

    const { rows } = await pool.query<BlogRow>(
      `UPDATE blogs
       SET title = $1,
           slug = $2,
           excerpt = $3,
           cover_image_url = $4,
           cover_caption = $5,
           category = $6,
           tags = $7::jsonb,
           author_name = $8,
           reading_time_min = $9,
           status = $10,
           is_featured = $11,
           seo_title = $12,
           seo_description = $13,
           published_at = COALESCE($14, published_at),
           blocks = $15::jsonb,
           updated_at = NOW()
       WHERE id = $16
       RETURNING *`,
      [
        title,
        slug,
        String(req.body?.excerpt ?? ''),
        String(req.body?.coverImageUrl ?? ''),
        String(req.body?.coverCaption ?? ''),
        String(req.body?.category ?? 'Outdoor (OOH)'),
        JSON.stringify(Array.isArray(req.body?.tags) ? req.body.tags : []),
        String(req.body?.authorName ?? 'Art Media Editorial'),
        Number(req.body?.readingTimeMin ?? 1),
        status,
        Boolean(req.body?.isFeatured),
        String(req.body?.seoTitle ?? ''),
        String(req.body?.seoDescription ?? ''),
        publishedAt,
        JSON.stringify(Array.isArray(req.body?.blocks) ? req.body.blocks : []),
        id,
      ]
    );

    if (rows.length === 0) {
      res.status(404).json({ error: 'Blog post not found.' });
      return;
    }

    res.json({ blog: mapBlogRow(rows[0]) });
  } catch (err) {
    console.error('Update blog error:', err);
    res.status(500).json({ error: 'Failed to update blog post.' });
  }
});

adminBlogRouter.patch('/:id/status', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const status = String(req.body?.status ?? '');
    if (!Number.isInteger(id) || !['DRAFT', 'SCHEDULED', 'PUBLISHED'].includes(status)) {
      res.status(400).json({ error: 'Invalid blog ID or status.' });
      return;
    }

    const publishedAt =
      status === 'PUBLISHED' ? new Date().toISOString() : null;

    const { rows } = await pool.query<BlogRow>(
      `UPDATE blogs
       SET status = $1,
           published_at = CASE WHEN $1 = 'PUBLISHED' AND published_at IS NULL THEN $2 ELSE published_at END,
           updated_at = NOW()
       WHERE id = $3
       RETURNING *`,
      [status, publishedAt, id]
    );

    if (rows.length === 0) {
      res.status(404).json({ error: 'Blog post not found.' });
      return;
    }

    res.json({ blog: mapBlogRow(rows[0]) });
  } catch (err) {
    console.error('Update blog status error:', err);
    res.status(500).json({ error: 'Failed to update blog status.' });
  }
});

adminBlogRouter.delete('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid blog ID.' });
      return;
    }

    const result = await pool.query('DELETE FROM blogs WHERE id = $1', [id]);
    if ((result.rowCount ?? 0) === 0) {
      res.status(404).json({ error: 'Blog post not found.' });
      return;
    }

    res.json({ ok: true });
  } catch (err) {
    console.error('Delete blog error:', err);
    res.status(500).json({ error: 'Failed to delete blog post.' });
  }
});
