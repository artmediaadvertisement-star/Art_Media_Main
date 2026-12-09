import assert from 'node:assert/strict';
import test from 'node:test';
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
 const application={...body,requestId:crypto.randomUUID(),jobId:id,profile:job.title,qualification:'Graduate',phone:'0000000000',resumeUrl:'https://example.invalid/test-cv'};
 assert.equal((await call('/careers/applications','POST',application)).status,201);
 assert.equal((await call('/admin/website/jobs/'+id,'PUT',{...job,status:'Closed'},token)).status,204);
 assert.equal((await call('/careers/'+id)).status,404);
 assert.equal((await call('/careers/applications','POST',{...application,requestId:crypto.randomUUID()})).status,409);
 const applications=await (await call('/admin/website/applications','GET',undefined,token)).json();
 assert.ok(applications.records.some(r=>r.id===application.requestId));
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
