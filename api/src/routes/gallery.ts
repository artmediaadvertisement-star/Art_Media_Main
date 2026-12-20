import { createHash } from 'node:crypto';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import type { ReadableStream as NodeReadableStream } from 'node:stream/web';
import { Router, type Request, type RequestHandler } from 'express';
import { pool } from '../db.js';
import { allowRoles, requireAuth } from '../middleware/auth.js';
import { getStorage, storageRequest } from '../objectStorage.js';

export const gallery = Router();
export const adminGallery = Router();

const maxImageBytes = 3 * 1024 * 1024;
const validId = /^[a-z0-9]+(?:-[a-z0-9]+)*-[a-f0-9]{16}$/;
const categories = new Set(['roadside', 'transit', 'street', 'indoor', 'digital', 'events', 'podcasts']);
const serviceIds = new Set([
  'outdoor-media', 'indoor-media', 'transit-media', 'digital-marketing', 'events-entertainment',
  'exhibitions-conferences', 'digital-billboards', 'static-billboards', 'airport-advertising',
  'street-furniture', 'event-management', 'celebrity-management',
]);
const fields = `id, title, image_alt AS "imageAlt", summary, category, category_label AS "categoryLabel",
  industry, services, created_at AS "createdAt", (removed_at IS NOT NULL) AS removing`;
const wrap = (handler: RequestHandler): RequestHandler =>
  (req, res, next) => { Promise.resolve(handler(req, res, next)).catch(next); };

function toGalleryItem(row: Record<string, unknown>) {
  return { ...row, imagePath: `/api/gallery/${row.id}/image` };
}

function clean(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function readImage(dataUrl: unknown): Buffer | null {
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
  return { title, imageAlt, summary, category, categoryLabel, industry, services: [...new Set(services)] };
}

function objectKey(id: string): string {
  return `gallery/${id}.webp`;
}

gallery.get('/', wrap(async (req, res) => {
  const service = clean(req.query.service);
  if (service && !serviceIds.has(service)) {
    res.status(400).json({ message: 'Unknown solution.' });
    return;
  }
  const { rows } = await pool.query(
    `SELECT ${fields} FROM gallery_images WHERE removed_at IS NULL
      AND ($1 = '' OR $1 = ANY(services)) ORDER BY created_at DESC, id`,
    [service],
  );
  res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  res.json({ images: rows.map(toGalleryItem) });
}));

gallery.get('/:id/image', wrap(async (req, res) => {
  const id = String(req.params.id);
  if (id.length > 100 || !validId.test(id)) {
    res.sendStatus(404);
    return;
  }
  const { rowCount } = await pool.query(
    'SELECT 1 FROM gallery_images WHERE id = $1 AND removed_at IS NULL', [id],
  );
  if (!rowCount) {
    res.sendStatus(404);
    return;
  }
  const storage = getStorage('media');
  if (!storage) {
    res.sendStatus(503);
    return;
  }
  const object = await storageRequest(storage, objectKey(id));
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
    .set('Cache-Control', 'public, max-age=31536000, immutable');
  if (contentLength) res.set('Content-Length', contentLength);
  if (etag) res.set('ETag', etag);
  await pipeline(Readable.fromWeb(object.body as NodeReadableStream), res);
}));

adminGallery.use(requireAuth, allowRoles('Content Editor'));
adminGallery.use((_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

adminGallery.get('/', wrap(async (_req, res) => {
  const { rows } = await pool.query(`SELECT ${fields} FROM gallery_images ORDER BY created_at DESC, id`);
  res.json({ images: rows.map(toGalleryItem) });
}));

adminGallery.post('/', wrap(async (req, res) => {
  const image = readImage(req.body?.dataUrl);
  const details = readDetails(req.body);
  if (!image || !details) {
    res.status(400).json({ message: 'Choose a valid WebP up to 3 MB and enter a title, alt text and format.' });
    return;
  }

  const storage = getStorage('media');
  if (!storage) {
    res.status(503).json({ message: 'Gallery storage is unavailable.' });
    return;
  }
  const hash = createHash('sha256').update(image).digest('hex');
  const stem = details.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 72).replace(/^-|-$/g, '');
  const id = `${stem || 'placement'}-${hash.slice(0, 16)}`;
  const db = await pool.connect();
  try {
    await db.query('BEGIN');
    await db.query('SELECT pg_advisory_xact_lock(hashtextextended($1, 0))', [hash]);
    const existing = await db.query(`SELECT ${fields} FROM gallery_images WHERE content_hash = $1`, [hash]);
    if (existing.rowCount) {
      await db.query('COMMIT');
      if (existing.rows[0].removing) {
        res.status(409).json({ message: 'Finish removing this image before adding it again.' });
      } else {
        res.json({ image: toGalleryItem(existing.rows[0]) });
      }
      return;
    }

    await storageRequest(storage, objectKey(id), { bytes: image, mime: 'image/webp' });
    const result = await db.query(
      `INSERT INTO gallery_images (id, content_hash, title, image_alt, summary, category, category_label, industry, services)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING ${fields}`,
      [id, hash, details.title, details.imageAlt, details.summary, details.category,
        details.categoryLabel, details.industry, details.services],
    );
    await db.query('COMMIT');
    res.status(201).json({ image: toGalleryItem(result.rows[0]) });
  } catch (error) {
    await db.query('ROLLBACK');
    throw error;
  } finally {
    db.release();
  }
}));

adminGallery.patch('/:id', wrap(async (req, res) => {
  const details = readDetails(req.body);
  if (!details) {
    res.status(400).json({ message: 'Check the title, alt text, format and solution assignments.' });
    return;
  }

  const { rows } = await pool.query(
    `UPDATE gallery_images SET title=$2, image_alt=$3, summary=$4, category=$5, category_label=$6, industry=$7, services=$8
     WHERE id=$1 AND removed_at IS NULL RETURNING ${fields}`,
    [req.params.id, details.title, details.imageAlt, details.summary, details.category,
      details.categoryLabel, details.industry, details.services],
  );
  if (!rows[0]) {
    res.sendStatus(404);
    return;
  }
  res.json({ image: toGalleryItem(rows[0]) });
}));

adminGallery.delete('/:id', wrap(async (req, res) => {
  const id = String(req.params.id);
  const storage = getStorage('media');
  const { rows } = await pool.query(
    'UPDATE gallery_images SET removed_at = COALESCE(removed_at, NOW()) WHERE id = $1 RETURNING content_hash',
    [id],
  );
  if (!rows[0]) {
    res.sendStatus(204);
    return;
  }
  if (!storage) {
    res.status(503).json({ message: 'The image is hidden. Retry removal when gallery storage is available.' });
    return;
  }
  const db = await pool.connect();
  try {
    await db.query('BEGIN');
    await db.query('SELECT pg_advisory_xact_lock(hashtextextended($1, 0))', [rows[0].content_hash]);
    const pending = await db.query(
      'SELECT 1 FROM gallery_images WHERE id = $1 AND removed_at IS NOT NULL', [id],
    );
    if (pending.rowCount) {
      await storageRequest(storage, objectKey(id), 'DELETE');
      await db.query('DELETE FROM gallery_images WHERE id = $1 AND removed_at IS NOT NULL', [id]);
    }
    await db.query('COMMIT');
    res.sendStatus(204);
  } catch {
    await db.query('ROLLBACK');
    res.status(502).json({ message: 'The image is hidden. Retry removal to delete it from storage.' });
  } finally {
    db.release();
  }
}));
