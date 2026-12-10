import { randomUUID } from 'node:crypto';
import { Router } from 'express';
import { requireAuth, allowRoles } from '../middleware/auth.js';
import { getStorage, storageRequest } from '../objectStorage.js';

const router = Router();
export const publicMedia = Router();
const imageTypes = { webp: 'image/webp', jpeg: 'image/jpeg', png: 'image/png' } as const;

publicMedia.get('/:fileName', async (req, res, next) => {
  const name = String(req.params.fileName);
  const match = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}\.(webp|jpeg|png)$/.exec(name);
  const storage = getStorage('media');
  res.set('Cache-Control', 'no-store');
  if (!match || storage?.provider !== 'railway') {
    res.sendStatus(404);
    return;
  }
  try {
    const object = await storageRequest(storage, 'articles/' + name);
    if (!object.ok) {
      await object.body?.cancel();
      res.sendStatus(404);
      return;
    }
    const mime = imageTypes[match[1] as keyof typeof imageTypes];
    res.type(mime).set('X-Content-Type-Options', 'nosniff');
    res.send(Buffer.from(await object.arrayBuffer()));
  } catch (error) {
    next(error);
  }
});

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
  const storage = getStorage('media');
  const apiOrigin = process.env.MEDIA_PUBLIC_API_URL || (process.env.RAILWAY_PUBLIC_DOMAIN && 'https://' + process.env.RAILWAY_PUBLIC_DOMAIN);
  const publicUrl = (storage?.provider === 'railway' ? apiOrigin && apiOrigin.replace(/\/$/, '') + '/api/media' : process.env.R2_PUBLIC_URL?.replace(/\/$/, ''));
  if (!storage || !publicUrl) {
    res.status(503).json({ error: 'Image uploads are unavailable. Add an HTTPS image link or try again later.' });
    return;
  }
  const key = 'articles/' + randomUUID() + '.' + file[2].toLowerCase();
  try {
    await storageRequest(storage, key, { bytes, mime });
    res.status(201).json({ url: publicUrl + '/' + (storage.provider === 'railway' ? key.slice('articles/'.length) : key), fileName: key.split('/').at(-1), storage: storage.provider });
  } catch (error) {
    next(error);
  }
});

export default router;
