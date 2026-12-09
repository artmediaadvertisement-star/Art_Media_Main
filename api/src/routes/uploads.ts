import { randomUUID } from 'node:crypto';
import { Router } from 'express';
import { requireAuth, allowRoles } from '../middleware/auth.js';
import { bucketConfigured, r2Request } from '../r2.js';

const router = Router();
router.use(requireAuth, allowRoles('Content Editor'));

router.post('/', async (req, res, next) => {
  const file = /^data:(image\/(webp|jpeg|png));base64,([a-z0-9+/]+={0,2})$/i.exec(String(req.body?.dataUrl ?? ''));
  if (!file) {
    res.status(400).json({ error: 'Upload a WebP, JPEG or PNG image.' });
    return;
  }
  const bytes = Buffer.from(file[3], 'base64');
  const mime = file[1].toLowerCase();
  const signature = bytes.subarray(0, 12);
  const valid = mime === 'image/webp'
    ? signature.toString('ascii', 0, 4) === 'RIFF' && signature.toString('ascii', 8, 12) === 'WEBP'
    : mime === 'image/png' ? signature.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))
    : signature.subarray(0, 3).equals(Buffer.from('ffd8ff', 'hex'));
  if (!valid || bytes.length > 3 * 1024 * 1024) {
    res.status(400).json({ error: 'Choose a valid image of 3 MB or less.' });
    return;
  }
  const bucket = process.env.R2_BUCKET;
  const publicUrl = process.env.R2_PUBLIC_URL?.replace(/\/$/, '');
  if (!bucket || !bucketConfigured(bucket) || !publicUrl) {
    res.status(503).json({ error: 'Image uploads are unavailable. Add an HTTPS image link or try again later.' });
    return;
  }
  const key = 'articles/' + randomUUID() + '.' + file[2].toLowerCase();
  try {
    await r2Request(bucket, key, { bytes, mime });
    res.status(201).json({ url: publicUrl + '/' + key, fileName: key.split('/').at(-1), storage: 'r2' });
  } catch (error) {
    next(error);
  }
});

export default router;
