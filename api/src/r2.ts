import { createRequire } from 'node:module';

interface SignedRequest {
  host: string;
  path: string;
  method: 'PUT' | 'GET';
  service: 's3';
  region: 'auto';
  headers: Record<string, string>;
  body?: Buffer;
}

const { sign } = createRequire(import.meta.url)('aws4') as {
  sign: (request: SignedRequest, credentials: { accessKeyId: string; secretAccessKey: string }) => SignedRequest;
};

export function bucketConfigured(bucket: string | undefined) {
  return Boolean(bucket && process.env.R2_ACCOUNT_ID && process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY);
}

export async function r2Request(bucket: string, key: string, upload?: { bytes: Buffer; mime: string }) {
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = process.env;
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) throw new Error('Object storage is not configured.');
  const path = '/' + [bucket, ...key.split('/')].map(encodeURIComponent).join('/');
  const host = R2_ACCOUNT_ID + '.r2.cloudflarestorage.com';
  const signed = sign({
    host, path, service: 's3', region: 'auto', method: upload ? 'PUT' : 'GET',
    headers: upload ? { 'Content-Type': upload.mime, 'Cache-Control': 'no-store' } : {},
    body: upload?.bytes,
  }, { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY });
  const response = await fetch('https://' + host + path, {
    method: signed.method, headers: signed.headers, body: upload && new Uint8Array(upload.bytes),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error('Object storage could not complete the request.');
  return response;
}
