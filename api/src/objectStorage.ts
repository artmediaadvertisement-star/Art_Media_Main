import { createRequire } from 'node:module';

interface SignedRequest {
  host: string;
  path: string;
  method: 'PUT' | 'GET' | 'DELETE';
  service: 's3';
  region: string;
  headers: Record<string, string>;
  body?: Buffer;
}

interface Storage {
  bucket: string;
  endpoint: URL;
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
  virtualHost: boolean;
  provider: 'r2' | 'railway';
}

const { sign } = createRequire(import.meta.url)('aws4') as {
  sign: (request: SignedRequest, credentials: { accessKeyId: string; secretAccessKey: string }) => SignedRequest;
};

export function getStorage(purpose: 'media' | 'cv'): Storage | null {
  if (process.env.OBJECT_STORAGE_PROVIDER === 'railway') {
    const prefix = purpose === 'media' ? 'MEDIA_S3_' : 'CV_S3_';
    const bucket = process.env[prefix + 'BUCKET'];
    const endpoint = process.env[prefix + 'ENDPOINT'];
    const accessKeyId = process.env[prefix + 'ACCESS_KEY_ID'];
    const secretAccessKey = process.env[prefix + 'SECRET_ACCESS_KEY'];
    if (!bucket || !endpoint || !accessKeyId || !secretAccessKey) return null;
    const url = URL.parse(endpoint);
    if (!url || url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) return null;
    return {
      bucket, endpoint: url, accessKeyId, secretAccessKey,
      region: process.env[prefix + 'REGION'] || 'auto',
      virtualHost: process.env[prefix + 'URL_STYLE'] !== 'path',
      provider: 'railway',
    };
  }

  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = process.env;
  const bucket = purpose === 'media' ? process.env.R2_BUCKET : process.env.R2_PRIVATE_CV_BUCKET;
  if (!bucket || !R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) return null;
  return {
    bucket, endpoint: new URL(`https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`),
    accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY,
    region: 'auto', virtualHost: false, provider: 'r2',
  };
}

export async function storageRequest(storage: Storage, key: string, operation?: { bytes: Buffer; mime: string } | 'DELETE') {
  const url = new URL(storage.endpoint);
  const parts = key.split('/');
  if (storage.virtualHost) url.hostname = storage.bucket + '.' + url.hostname;
  else parts.unshift(storage.bucket);
  const path = '/' + parts.map(encodeURIComponent).join('/');
  const upload = typeof operation === 'object' ? operation : undefined;
  const method = operation === 'DELETE' ? 'DELETE' : upload ? 'PUT' : 'GET';
  const signed = sign({
    host: url.host, path, service: 's3', region: storage.region, method,
    headers: upload ? { 'Content-Type': upload.mime, 'Cache-Control': 'no-store' } : {},
    body: upload?.bytes,
  }, { accessKeyId: storage.accessKeyId, secretAccessKey: storage.secretAccessKey });
  url.pathname = path;
  const response = await fetch(url, {
    method: signed.method, headers: signed.headers, body: upload && new Uint8Array(upload.bytes),
    redirect: 'error', signal: AbortSignal.timeout(15000),
  });
  if (!response.ok && (upload || response.status !== 404)) {
    await response.body?.cancel();
    throw new Error('Object storage could not complete the request.');
  }
  return response;
}
