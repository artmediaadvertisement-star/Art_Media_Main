import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';
import { makeResumePdf } from './resume-fixture.mjs';
import { listCalBookings } from '../api/dist/calBookings.js';
const api=process.env.API_BASE_URL;
if(!api || !['localhost','127.0.0.1'].includes(new URL(api).hostname))throw new Error('Use the isolated local test API.');
const web='http://127.0.0.1:3000';

function call(path,method='GET',body,token){
 return fetch(api+'/api'+path,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined});
}
test('proposal pages, detail URLs, redirects and missing pages',async()=>{
 for(const path of ['/','/about','/services','/portfolio','/awards-recognition','/sponsored-events','/contact','/csr','/careers','/blog','/privacy-policy','/cookies-policy','/services/airport-advertising','/portfolio/gantries','/sponsored-events/iifa','/sitemap.xml','/robots.txt']){
   const response=await fetch(web+path);assert.equal(response.status,200,path);if(!path.includes('.'))assert.match(await response.text(),/<h1[\s>]/,path);
 }
 assert.equal((await fetch(web+'/services/absent')).status,404);
 assert.equal((await fetch(web+'/about-us',{redirect:'manual'})).status,308);
});
test('campaign and meeting requests persist once, and hiring uses the published opening',async()=>{
 const auth=await call('/auth/login','POST',{email:process.env.BOOTSTRAP_ADMIN_EMAIL,password:process.env.BOOTSTRAP_ADMIN_PASSWORD});
 assert.equal(auth.status,200);const {token}=await auth.json();assert.ok(token);
 assert.equal((await call('/admin/website/leads')).status,401);
 assert.equal((await call('/admin/website/cal-bookings')).status,401);
 const calendar = await call('/admin/website/cal-bookings', 'GET', undefined, token);
 assert.equal(calendar.status, 200);
 assert.deepEqual(await calendar.json(), { configured: false, bookings: [] });
 const body={requestId:crypto.randomUUID(),fullName:'QA Example',email:'qa@example.invalid',message:'Isolated test brief'};
 assert.equal((await call('/contact','POST',{...body,email:'invalid'})).status,400);
 const sent=await call('/contact','POST',body);assert.equal(sent.status,201);assert.equal((await sent.json()).referenceId,body.requestId);
 assert.equal((await call('/contact','POST',body)).status,200);
 assert.equal((await call('/contact','POST',{...body,message:'Changed'})).status,409);
 assert.equal((await call('/contact','POST',{...body,requestId:crypto.randomUUID(),kind:'meeting',preferredTime:'2030-03-04T11:00'})).status,201);
 const {records}=await (await call('/admin/website/leads','GET',undefined,token)).json();
 assert.equal(records.filter(r=>r.id===body.requestId).length,1);
 assert.equal((await call('/admin/website/leads/'+body.requestId,'PATCH',{status:'Contacted'},token)).status,204);
 const id=crypto.randomUUID();const job={title:'Test planner',department:'Media',location:'Mumbai',type:'Full-time',description:'Test opening',status:'Open'};
 assert.equal((await call('/admin/website/jobs/'+id,'PUT',job,token)).status,204);
 assert.equal((await fetch(web+'/careers/'+id)).status,200);
 const application={...body,requestId:crypto.randomUUID(),jobId:id,profile:job.title,qualification:'Graduate',phone:'0000000000',resumeFileName:'test-resume.pdf',cvBase64:makeResumePdf().toString('base64')};
 assert.equal((await call('/careers/applications','POST',{...application,cvBase64:undefined,resumeUrl:'https://example.invalid/test-cv'})).status,400);
 assert.equal((await call('/careers/applications','POST',application)).status,201);
 assert.equal((await call('/careers/applications','POST',application)).status,200);
 const cvPath='/admin/website/applications/'+application.requestId+'/cv';
 assert.equal((await call(cvPath)).status,401);
 const downloaded=await call(cvPath,'GET',undefined,token);
 assert.equal(downloaded.status,200);
 assert.deepEqual(Buffer.from(await downloaded.arrayBuffer()),makeResumePdf());
 assert.equal((await call('/admin/website/jobs/'+id,'PUT',{...job,status:'Closed'},token)).status,204);
 assert.equal((await call('/careers/'+id)).status,404);
 assert.equal((await call('/careers/applications','POST',{...application,requestId:crypto.randomUUID()})).status,409);
 const applications=await (await call('/admin/website/applications','GET',undefined,token)).json();
 assert.ok(applications.records.some(r=>r.id===application.requestId&&r.details.cvKey&&r.details.resumeFileName==='test-resume.pdf'));
 assert.equal((await call('/admin/website/jobs/'+id,'DELETE',undefined,token)).status,204);
 const appPath='/admin/website/applications/'+application.requestId;
 assert.equal((await call(appPath,'DELETE')).status,401);
 assert.equal((await call(appPath,'DELETE',undefined,token)).status,204);
 assert.equal((await call(cvPath,'GET',undefined,token)).status,404);
 assert.ok(!(await (await call('/admin/website/applications','GET',undefined,token)).json()).records.some(r=>r.id===application.requestId));
 const deleteLead={...body,requestId:crypto.randomUUID()};
 assert.equal((await call('/contact','POST',deleteLead)).status,201);
 assert.equal((await call('/admin/website/leads/'+deleteLead.requestId,'DELETE',undefined,token)).status,204);
 assert.ok(!(await (await call('/admin/website/leads','GET',undefined,token)).json()).records.some(r=>r.id===deleteLead.requestId));
});

test('public blog reflects publishing and admin sees consented page counts', async () => {
 const auth = await call('/auth/login', 'POST', { email: process.env.BOOTSTRAP_ADMIN_EMAIL, password: process.env.BOOTSTRAP_ADMIN_PASSWORD });
 const { token } = await auth.json();
 const title = 'Art Media workflow test';
 const response = await call('/admin/blogs', 'POST', { title, status: 'DRAFT' }, token);
 assert.equal(response.status, 201);
 const { blog } = await response.json();
 assert.equal((await call('/blogs/' + blog.slug)).status, 404);
 const next = await call('/admin/blogs/' + blog.id, 'PUT', { ...blog, status: 'PUBLISHED', publishedAt: new Date().toISOString() }, token);
 assert.equal(next.status, 200);
 const page = await fetch(web + '/blog/' + blog.slug);
 assert.equal(page.status, 200);
 assert.match(await page.text(), /Art Media workflow test/);
 assert.equal((await call('/views', 'POST', { path: '/portfolio' })).status, 204);
 const analytics = await call('/admin/website/analytics', 'GET', undefined, token);
 assert.equal(analytics.status, 200);
 const { pages } = await analytics.json();
 assert.ok(pages.some(page => page.path === '/portfolio' && page.views >= 1));
});

test('staff confirmation queues exactly one email and gives it a stable retry key', async () => {
  const auth = await call('/auth/login', 'POST', {
    email: process.env.BOOTSTRAP_ADMIN_EMAIL, password: process.env.BOOTSTRAP_ADMIN_PASSWORD,
  });
  assert.equal(auth.status, 200);
  const { token } = await auth.json();
  const requestId = crypto.randomUUID();
  const futureIst = new Date(Date.now() + 7 * 86400000 + 19800000).toISOString().slice(0, 16);
  const requestBody = {
    requestId, fullName: 'Meeting verification', email: 'meeting-qa@example.invalid',
    message: 'Campaign meeting test', kind: 'meeting', preferredTime: futureIst,
  };
  assert.equal((await call('/contact', 'POST', requestBody)).status, 201);
  const path = '/admin/website/meetings/' + requestId + '/confirm';
  assert.equal((await call(path, 'POST')).status, 401);
  const confirmation = await Promise.all([call(path, 'POST', undefined, token), call(path, 'POST', undefined, token)]);
  assert.deepEqual(confirmation.map(result => result.status), [204, 204]);
  const getLead = async () => {
    const response = await call('/admin/website/leads', 'GET', undefined, token);
    return (await response.json()).records.find(record => record.id === requestId);
  };
  const lead = await getLead();
  assert.ok(lead.meetingConfirmedAt);
  assert.equal(lead.status, 'Contacted');
  assert.equal(lead.notifications.filter(item => item.audience === 'meeting-confirmation').length, 1);
  assert.ok(lead.notifications.every(item => item.status === 'setup_required'));

  const overview = await call('/admin/website/overview', 'GET', undefined, token);
  assert.equal(overview.status, 200);
  const { metrics } = await overview.json();
  assert.ok(metrics.activeInquiries > 0 && metrics.meetingRequests > 0 && metrics.publishedArticles > 0);
  assert.equal((await call('/admin/website/overview')).status, 401);

  const database = new URL(process.env.DATABASE_URL);
  assert.equal(database.pathname, '/artmedia_test');
  assert.ok(['127.0.0.1','localhost'].includes(database.hostname));
  const { pool } = await import('../api/dist/db.js');
  const { deliverNextWebsiteEmail } = await import('../api/dist/mail.js');
  const key = 'artmedia-' + requestId + '-meeting-confirmation';
  const attempts = [];
  process.env.RESEND_API_KEY = 'test-transport-only';
  process.env.MAIL_FROM = 'qa@example.invalid';
  const transport = async (_url, options) => {
    const headers = new Headers(options.headers);
    if (headers.get('Idempotency-Key') === key) {
      attempts.push({ key: headers.get('Idempotency-Key'), message: JSON.parse(options.body) });
      if (attempts.length === 1) return new Response('', { status: 503 });
    }
    return new Response(null, { status: 202 });
  };
  try {
    while (await deliverNextWebsiteEmail(transport)) { /* drain test fixture only */ }
    assert.equal(attempts.length, 1);
    const delayed = await pool.query("SELECT available_at > now() AS delayed, sent_at FROM website_mail WHERE request_id=$1 AND audience='meeting-confirmation'", [requestId]);
    assert.equal(delayed.rows[0].delayed, true);
    assert.equal(delayed.rows[0].sent_at, null);
    await pool.query("UPDATE website_mail SET available_at=now() WHERE request_id=$1 AND audience='meeting-confirmation'", [requestId]);
    assert.equal(await deliverNextWebsiteEmail(transport), true);
    assert.equal(attempts.length, 2);
    assert.deepEqual(attempts[0], attempts[1]);
    assert.match(attempts[1].message.text, /IST/);
    assert.deepEqual(attempts[1].message.to, [requestBody.email]);
    const notified = await getLead();
    assert.equal(notified.notifications.find(item => item.audience === 'meeting-confirmation').status, 'accepted');
  } finally {
    delete process.env.RESEND_API_KEY;
    delete process.env.MAIL_FROM;
    await pool.end();
  }
});

test('Cal.com v2 booking sync follows cursors and normalizes meeting data', async (t) => {
  const first = {
    uid: 'first', title: 'Consultation', start: '2027-01-05T09:30:00Z',
    end: '2027-01-05T10:00:00Z', status: 'accepted',
    attendees: [{ name: 'Guest', email: 'guest@example.invalid', timeZone: 'Asia/Kolkata' }],
    meetingUrl: 'https://example.invalid/meeting',
  };
  const second = {
    uid: 'second', start: '2027-01-07T09:30:00Z', status: 'pending',
    attendees: [], location: 'In person',
  };
  const nextCursor = 'next+/=';
  const fetchMock = t.mock.method(globalThis, 'fetch', async (request, { headers }) => {
    const url = new URL(request);
    assert.equal(url.origin + url.pathname, 'https://api.cal.com/v2/bookings');
    assert.equal(url.searchParams.get('limit'), '100');
    assert.equal(headers['cal-api-version'], '2026-05-01');
    assert.equal(headers.Authorization, 'Bearer cal_test');
    const cursor = url.searchParams.get('cursor');
    if (cursor === null) {
      return Response.json({ status: 'success', data: [first], pagination: { hasMore: true, nextCursor } });
    }
    assert.equal(cursor, nextCursor);
    return Response.json({ status: 'success', data: [second], pagination: { hasMore: false, nextCursor: null } });
  });
  const bookings = await listCalBookings('cal_test');
  assert.equal(fetchMock.mock.callCount(), 2);
  assert.deepEqual(bookings.map(({ id }) => id), ['first', 'second']);
  assert.deepEqual(bookings[0].attendees, first.attendees);
  assert.equal(bookings[0].meetingUrl, first.meetingUrl);
  assert.equal(bookings[1].meetingUrl, '');
  assert.equal(bookings[1].status, 'pending');
});

test('Cal.com v2 surfaces rejected credentials without retrying through a legacy endpoint', async (t) => {
  const fetchMock = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 401 }));
  await assert.rejects(listCalBookings('cal_test'), /rejected the Railway API key/);
  assert.equal(fetchMock.mock.callCount(), 1);
});

test('campaign gallery protects changes and validates WebP uploads', async () => {
  const list = await call('/gallery');
  assert.equal(list.status, 200);
  assert.deepEqual(await list.json(), { images: [] });
  assert.equal((await call('/gallery?service=outdoor-media')).status, 200);
  assert.equal((await call('/gallery?service=unknown-service')).status, 400);
  assert.equal((await call('/gallery/missing-0011223344556677/image')).status, 404);
  assert.equal((await call('/admin/gallery')).status, 401);
  assert.equal((await call('/admin/gallery', 'POST', {})).status, 401);

  const session = await call('/auth/login', 'POST', {
    email: process.env.BOOTSTRAP_ADMIN_EMAIL,
    password: process.env.BOOTSTRAP_ADMIN_PASSWORD,
  });
  assert.equal(session.status, 200);
  const { token } = await session.json();
  assert.equal((await call('/admin/gallery', 'GET', undefined, token)).status, 200);

  const metadata = {
    title: 'Gallery verification', imageAlt: 'Example billboard',
    summary: 'Isolated test', category: 'roadside', categoryLabel: 'Roadside billboard',
    industry: 'Finance', services: ['outdoor-media', 'static-billboards'],
  };
  assert.equal((await call('/admin/gallery', 'POST', {
    ...metadata, dataUrl: 'data:image/webp;base64,AA==',
  }, token)).status, 400);
});

test('managed gallery sections, newest first, covers, deduplication and archive', async()=>{
  const get=async()=>{const r=await call('/gallery/sections');assert.equal(r.status,200);return (await r.json()).sections;};
  const all=await get();assert.equal(all.length,42);
  assert.equal(all.find(s=>s.id==="outdoor-media:gantries").images.length,2);
  assert.equal(all.find(s=>s.id==="csr:community-relief").images.length,4);
  assert.ok(all.some(s=>s.id==="entertainment:showcases"));
  assert.ok(all.find(s=>s.id==='transit-media:bqs').images.length>0);
  assert.ok(all.find(s=>s.id.startsWith('awards:')).images.length>0);
  const session=await call('/auth/login','POST',{email:process.env.BOOTSTRAP_ADMIN_EMAIL,password:process.env.BOOTSTRAP_ADMIN_PASSWORD});
  assert.equal(session.status,200);const {token}=await session.json();
  const section='outdoor-media:static', second='projects:real-estate';
  const metadata={title:'QA image one',imageAlt:'QA placement',summary:'isolated gallery test',category:'roadside',categoryLabel:'Roadside',industry:'Real Estate',services:['outdoor-media'],sections:[section,second]};
  const bytes=await readFile(new URL('../web/public/media/about-banner.webp',import.meta.url));
  const bytes2=await readFile(new URL('../web/public/media/contact-hero.webp',import.meta.url));
  const upload=(b,overrides={})=>call('/admin/gallery','POST',{...metadata,...overrides,dataUrl:'data:image/webp;base64,'+b.toString('base64')},token);
  const r1=await upload(bytes);assert.equal(r1.status,201);const a=(await r1.json()).image;
  const r2=await upload(bytes2,{title:'QA image two'});assert.equal(r2.status,201);const b=(await r2.json()).image;
  const getSection=async id=>(await get()).find(s=>s.id===id);
  const patch=(id,body)=>call('/admin/gallery/'+id,'PATCH',body,token);
  assert.deepEqual((await getSection(section)).images.slice(0,2).map(p=>p.id),[b.id,a.id]);
  assert.equal((await patch(a.id,{action:'cover',section})).status,200);
  let gallery=await getSection(section);assert.equal(gallery.coverId,a.id);assert.equal(gallery.images[0].id,b.id);
  const duplicate=await upload(bytes,{sections:['indoor-media:mall-atriums']});assert.equal(duplicate.status,200);
  assert.equal((await duplicate.json()).image.id,a.id);
  assert.equal((await getSection('indoor-media:mall-atriums')).images[0].id,a.id);
  assert.equal((await patch(a.id,{action:'move-top',section})).status,200);
  assert.equal((await getSection(section)).images[0].id,a.id);
  assert.equal((await patch(a.id,{action:'unassign',section})).status,200);
  assert.equal((await getSection(section)).coverId,b.id);
  assert.ok((await getSection(second)).images.some(p=>p.id===a.id));
  assert.equal((await call('/admin/gallery/'+b.id,'DELETE',undefined,token)).status,204);
  assert.ok(!(await getSection(section)).images.some(p=>p.id===b.id));
  assert.equal((await patch(b.id,{action:'restore'})).status,200);
  assert.ok((await getSection(section)).images.some(p=>p.id===b.id));
  assert.equal((await call('/gallery/'+a.id+'/image')).status,200);
  assert.equal((await call('/admin/gallery/'+a.id,'DELETE',undefined,token)).status,204);
  assert.equal((await call('/admin/gallery/'+b.id,'DELETE',undefined,token)).status,204);
});

test('website photos can be replaced and restored without changing the gallery layout',async()=>{
 const source='/media/hero-poster.webp';
 const session=await call('/auth/login','POST',{email:process.env.BOOTSTRAP_ADMIN_EMAIL,password:process.env.BOOTSTRAP_ADMIN_PASSWORD});
 assert.equal(session.status,200);const {token}=await session.json();
 assert.equal((await call('/admin/site-media')).status,401);
 const inventory=await call('/admin/site-media','GET',undefined,token);
 assert.equal(inventory.status,200);
 const {slots}=await inventory.json();
 for(const key of [source,'/media/preloader/outdoor-1.webp','/media/contact-hero.webp','/brand/logo-color.webp','team:daksh-sethi'])assert.ok(slots.some(s=>s.source===key),key);
 const gallery=slots.find(s=>s.group==='Gallery photos');assert.ok(gallery);
 const bytes=await readFile(new URL('../web/public/media/contact-hero.webp',import.meta.url));
 const dataUrl='data:image/webp;base64,'+bytes.toString('base64');
 assert.equal((await call('/admin/site-media','PUT',{source:'/media/nonexistent.webp',dataUrl},token)).status,404);
 assert.equal((await call('/admin/site-media','PUT',{source,dataUrl:'data:image/webp;base64,AA=='},token)).status,400);
 try{
  const r=await call('/admin/site-media','PUT',{source,dataUrl,alt:'Replacement test'},token);assert.equal(r.status,200);
  const {replacement}=await r.json();
  const map=await (await call('/site-media')).json();assert.equal(map.overrides[source].imagePath,replacement.imagePath);
  const image=await fetch(api+replacement.imagePath);assert.equal(image.status,200);assert.equal(image.headers.get('content-type'),'image/webp');assert.deepEqual(Buffer.from(await image.arrayBuffer()),bytes);
  const home=await (await fetch(web+'/')).text();assert.ok(home.includes(replacement.imagePath));assert.ok(home.includes('Replacement test'));
  const g=await call('/admin/site-media','PUT',{source:gallery.source,dataUrl},token);assert.equal(g.status,200);
  assert.equal((await fetch(api+gallery.source,{redirect:'manual'})).status,302);
  assert.equal((await call('/admin/site-media','DELETE',{source:gallery.source},token)).status,204);
 }finally{
  await call('/admin/site-media','DELETE',{source},token);
  await call('/admin/site-media','DELETE',{source:gallery.source},token);
 }
 const restored=await (await call('/site-media')).json();assert.equal(restored.overrides[source],undefined);
 const home=await (await fetch(web+'/')).text();assert.ok(home.includes('/media/hero-poster.webp'));
});

test('custom galleries create, publish, archive and restore without losing photos or covers',async()=>{
 const session=await call('/auth/login','POST',{email:process.env.BOOTSTRAP_ADMIN_EMAIL,password:process.env.BOOTSTRAP_ADMIN_PASSWORD});
 assert.equal(session.status,200);const {token}=await session.json();
 const label='QA Custom Gallery';
 const create=(group='projects')=>call('/admin/gallery/sections','POST',{group,label},token);
 assert.equal((await call('/admin/gallery/sections','POST',{group:'projects',label})).status,401);
 assert.equal((await create('invalid')).status,400);
 const result=await create();assert.equal(result.status,201);const {section}=await result.json();assert.equal(section.label,label);
 assert.equal((await create()).status,409);
 const id=section.id;
 const sections=async()=> (await (await call('/gallery/sections?group=projects')).json()).sections;
 assert.equal((await sections()).find(s=>s.id===id).images.length,0);
 const fixture=(await sections()).find(s=>s.images.length).images[0];
 const placements=fixture.placements.map(p=>p.section);
 const patch=(body)=>call('/admin/gallery/'+fixture.id,'PATCH',body,token);
 const state=(action)=>call('/admin/gallery/sections/'+encodeURIComponent(id),'PATCH',{action},token);
 try{
  assert.equal((await patch({...fixture,sections:[...placements,id]})).status,200);
  assert.equal((await patch({action:'cover',section:id})).status,200);
  const before=(await sections()).find(s=>s.id===id);
  assert.equal(before.coverId,fixture.id);
  assert.ok((await (await fetch(web+'/projects')).text()).includes(label));
  assert.equal((await state('archive')).status,204);
  assert.ok(!(await sections()).some(s=>s.id===id));
  assert.ok(!(await (await fetch(web+'/projects')).text()).includes(label));
  const admin=await (await call('/admin/gallery','GET',undefined,token)).json();
  assert.ok(admin.sections.find(s=>s.id===id).archived);
  assert.ok(admin.images.find(i=>i.id===fixture.id).placements.some(p=>p.section===id));
  assert.equal((await patch({...fixture,sections:placements})).status,200);
  assert.equal((await state('restore')).status,204);
  const after=(await sections()).find(s=>s.id===id);
  assert.equal(after.coverId,before.coverId);
  assert.equal(after.images[0].positionAt,before.images[0].positionAt);
  assert.ok((await (await fetch(web+'/projects')).text()).includes(label));
 }finally{
  await state('restore');
  await patch({...fixture,sections:placements});
  await state('archive');
 }
});

test('split services, gantry and CSR galleries remain connected to admin',async()=>{
 const session=await call('/auth/login','POST',{email:process.env.BOOTSTRAP_ADMIN_EMAIL,password:process.env.BOOTSTRAP_ADMIN_PASSWORD});
 assert.equal(session.status,200);const {token}=await session.json();
 const sections=(await (await call('/gallery/sections')).json()).sections;
 const cases=[
  ['outdoor-media:gantries','/services/outdoor-media'],
  ['csr:community-relief','/csr'],
  ['events-entertainment:showcases','/services/events']
 ];
 for(const [id,path] of cases){
  const gallery=sections.find(s=>s.id===id);
  assert.ok(gallery?.images.length);
  const hero=gallery.images.find(p=>p.id===gallery.coverId);
  assert.ok(hero);
  const field=hero.imagePath;
  assert.ok((await (await fetch(web+path)).text()).includes(field),path+' displays its managed photo');
  assert.equal((await call('/admin/gallery/sections/'+encodeURIComponent(id),'PATCH',{action:'archive'},token)).status,204);
  try{
   const active=(await (await call('/gallery/sections')).json()).sections;
   assert.ok(!active.some(s=>s.id===id),id+' hidden');
   assert.ok(!(await (await fetch(web+path)).text()).includes(field),path+' hides archived photos');
  }finally{assert.equal((await call('/admin/gallery/sections/'+encodeURIComponent(id),'PATCH',{action:'restore'},token)).status,204);}
 }
 const fixture=sections.find(s=>s.id==='events-entertainment:showcases').images[0];
 const old=fixture.placements.map(p=>p.section);
 try{
  const res=await call('/admin/gallery/'+fixture.id,'PATCH',{...fixture,sections:[...old,'entertainment:showcases']},token);
  assert.equal(res.status,200);
  assert.ok((await (await fetch(web+'/services/entertainment')).text()).includes(fixture.imagePath));
 }finally{await call('/admin/gallery/'+fixture.id,'PATCH',{...fixture,sections:old},token);}
 const legacy=await fetch(web+'/services/events-entertainment',{redirect:'manual'});
 assert.ok([307,308].includes(legacy.status));
 assert.match(legacy.headers.get('location'),/\/services\/events$/);
 const sitemap=await (await fetch(web+'/sitemap.xml')).text();
 assert.ok(sitemap.includes('/services/events</loc>'));
 assert.ok(sitemap.includes('/services/entertainment</loc>'));
});

test('article media upload and stable public URL work on both storage providers', async()=>{
 const auth=await call('/auth/login','POST',{email:process.env.BOOTSTRAP_ADMIN_EMAIL,password:process.env.BOOTSTRAP_ADMIN_PASSWORD});
 const {token}=await auth.json();
 const image=Buffer.from('UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA','base64');
 const r=await call('/admin/uploads','POST',{dataUrl:'data:image/webp;base64,'+image.toString('base64')},token);
 assert.equal(r.status,201);const {url}=await r.json();assert.match(url,/^http:\/\/127\.0\.0\.1:4000\/api\/media\//);
 const read=await fetch(url);assert.equal(read.status,200);assert.equal(read.headers.get('content-type'),'image/webp');assert.deepEqual(Buffer.from(await read.arrayBuffer()),image);
});
