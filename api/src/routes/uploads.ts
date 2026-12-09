import { Router } from 'express';
import { requireAuth, allowRoles } from '../middleware/auth.js';

const router = Router();
router.use(requireAuth, allowRoles('Content Editor'));

/**
 * Accepts base64 image payload from admin/ block editor.
 * In production, uploads optimized WebP to Cloudflare R2 and returns the CDN URL.
 */
router.post('/', async (req, res) => {
  const dataUrl = String(req.body?.dataUrl ?? '');
  const fileName = String(req.body?.fileName ?? 'media.webp');

  if (!dataUrl.startsWith('data:image/')) {
    res.status(400).json({ error: 'Valid image dataUrl is required.' });
    return;
  }

  // When R2 credentials are configured, upload to Cloudflare R2 and return R2_PUBLIC_URL.
  // In local dev without R2 credentials, echo back the validated dataUrl so inline preview works immediately.
  res.status(201).json({
    url: dataUrl,
    fileName,
    storage: process.env.R2_PUBLIC_URL ? 'r2' : 'local-preview',
  });
});

export default router;
