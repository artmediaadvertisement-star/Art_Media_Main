import assert from 'node:assert/strict';
// This preload is only run by the isolated CI server; it never contacts real storage.
assert.equal(new URL(process.env.DATABASE_URL).pathname, '/artmedia_test');
assert.ok(['127.0.0.1','localhost'].includes(new URL(process.env.DATABASE_URL).hostname));
const native=globalThis.fetch;
const objects=new Map();
globalThis.fetch=async (input,init={})=>{
  const url=new URL(typeof input==='string'||input instanceof URL?input:input.url);
  // R2 uses path-style bucket addressing; Railway uses virtual hosts.
  const r2=url.hostname==='isolated-account.r2.cloudflarestorage.com';
  const bucket=r2?url.pathname.split('/')[1]:url.hostname.split('.')[0];
  if(r2)url.pathname=url.pathname.slice(bucket.length+1);
  if((r2 || url.hostname==='media-test.storage.invalid') && bucket==='media-test'){
  assert.match(new Headers(init.headers).get('authorization')||'', /^AWS4-HMAC-SHA256 /);
  assert.match(url.pathname,/^\/(?:gallery\/[a-z0-9-]+|website-images\/[a-f0-9]{64}|articles\/[a-f0-9-]{36})\.webp$/);
  if(init.method==='PUT'){assert.equal(new Headers(init.headers).get('content-type'),'image/webp');objects.set(url.pathname,Buffer.from(init.body));return new Response(null,{status:200});}
  return objects.has(url.pathname)?new Response(objects.get(url.pathname),{status:200,headers:{'content-type':'image/webp'}}):new Response(null,{status:404});
  }
  if(!(r2&&bucket==='cv-test')&&url.hostname!=='cv-test.storage.invalid') return native(input,init);
  assert.match(new Headers(init.headers).get('authorization')||'', /^AWS4-HMAC-SHA256 /);
  assert.match(url.pathname,/^\/applications\/[0-9a-f-]{36}-[0-9a-f]{64}\.pdf$/);
  if(init.method==='PUT'){assert.equal(new Headers(init.headers).get('content-type'),'application/pdf');objects.set(url.pathname,Buffer.from(init.body));return new Response(null,{status:200});}
  if(init.method==='DELETE'){objects.delete(url.pathname);return new Response(null,{status:204});}
  return objects.has(url.pathname)?new Response(objects.get(url.pathname),{status:200}):new Response(null,{status:404});
};
