import { createHash } from 'node:crypto';
import { Router, type RequestHandler } from 'express';
import rateLimit from 'express-rate-limit';
import { pool } from '../db.js';
import { requireAuth, allowRoles } from '../middleware/auth.js';
import { CalBookingsError, listCalBookings } from '../calBookings.js';
import { mailConfigured, mailStartAt } from '../mail.js';
import { getStorage, storageRequest } from '../objectStorage.js';

export const website = Router();
const intakeLimit=rateLimit({windowMs:15*60*1000,limit:20,standardHeaders:true,legacyHeaders:false,message:{message:'Too many submissions. Please try again later.'}});
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const wrap=(handler:RequestHandler):RequestHandler=>(req,res,next)=>{Promise.resolve(handler(req,res,next)).catch(next);};
const validEmail=(v:string)=>v.length<=254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const clean=(value:unknown)=>typeof value==='string'?value.trim():'';
const publicJobFields='id,title,department,location,employment_type AS type,description,status,posted_at AS "postedAt"';
website.get('/careers',wrap(async (_req,res)=>{
  const {rows}=await pool.query("SELECT "+publicJobFields+" FROM website_jobs WHERE status='Open' ORDER BY posted_at DESC");
  res.json({jobs:rows});
}));
website.get('/careers/settings', (_req, res) => {
  res.json({ pdfUpload: getStorage('cv')?.provider === 'railway' });
});
website.get('/careers/:id',wrap(async(req,res)=>{
  if(!uuid.test(String(req.params.id))){res.sendStatus(404);return;}
  const {rows}=await pool.query("SELECT "+publicJobFields+" FROM website_jobs WHERE id=$1 AND status='Open'",[req.params.id]);
  if(!rows.length){res.sendStatus(404);return;}res.json({job:rows[0]});
}));
website.post(['/contact','/careers/applications'],intakeLimit,wrap(async(req,res)=>{
  const body=req.body || {};
  const kind=req.path==='/careers/applications'?'application':body.kind==='meeting'?'meeting':'inquiry';
  const id=clean(body.requestId),name=clean(body.fullName),email=clean(body.email).toLowerCase();
  if(!uuid.test(id)||!name||name.length>120||!validEmail(email)){res.status(400).json({message:'Enter your name and a valid email address.'});return;}
  const keys=kind==='application'?['jobId','profile','qualification','phone','message']:['companyName','phone','vertical','dealPreference','cityOrMarket','message','preferredTime'];
  const details:Record<string,string>={};
  for(const key of keys){const val=clean(body[key]);if(val.length>(key==='message'?5000:250)){res.status(400).json({message:'One of the fields is too long.'});return;}details[key]=val;}
  let cv: Buffer | undefined;
  const cvBucket = getStorage('cv');
  if (kind === 'application') {
    if (!details.profile || !details.qualification || !details.phone || typeof body.cvBase64 !== 'string' || !body.cvBase64) {
      res.status(400).json({ message: 'Provide a profile, qualification, phone number and upload your PDF resume.' });
      return;
    }
    if (cvBucket?.provider !== 'railway') {
      res.status(503).json({ message: 'Resume uploads are temporarily unavailable. Please try again later.' });
      return;
    }
    if (body.cvBase64.length > 4 * 1024 * 1024 || !/^[A-Za-z0-9+/]+={0,2}$/.test(body.cvBase64)) {
      res.status(400).json({ message: 'Choose a valid PDF of 3 MB or less.' }); return;
    }
    cv = Buffer.from(body.cvBase64, 'base64');
    if (cv.length > 3 * 1024 * 1024 || cv.subarray(0, 5).toString('ascii') !== '%PDF-') {
      res.status(400).json({ message: 'Choose a valid PDF of 3 MB or less.' }); return;
    }
    const digest = createHash('sha256').update(cv).digest('hex');
    details.cvKey = 'applications/' + id + '-' + digest + '.pdf';
    details.resumeFileName = clean(body.resumeFileName).replace(/[\\/\x00-\x1f\x7f]/g, '_').slice(0, 180) || 'resume.pdf';
  } else if (!details.message) {
    res.status(400).json({message:'Add your campaign brief.'});
    return;
  }
  if (kind === 'meeting') {
    const preferredTime = /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(details.preferredTime)
      ? Date.parse(details.preferredTime + '+05:30')
      : NaN;
    if (!Number.isFinite(preferredTime) || preferredTime <= Date.now()) {
      res.status(400).json({message:'Choose a future date and time in India Standard Time.'});
      return;
    }
  }
  const hash=createHash('sha256').update(JSON.stringify([kind,name,email,details])).digest('hex');
  const client=await pool.connect();
  try{
    await client.query('BEGIN');
    const existing=await client.query('SELECT request_hash FROM website_requests WHERE id=$1',[id]);
    if(!existing.rowCount && kind==='application' && details.jobId){
      const role=uuid.test(details.jobId) && (await client.query("SELECT id FROM website_jobs WHERE id=$1 AND status='Open' FOR SHARE",[details.jobId])).rowCount;
      if(!role){await client.query('ROLLBACK');res.status(409).json({message:'This position is closed. You may submit a general application.'});return;}
    }
    const inserted=await client.query('INSERT INTO website_requests(id,kind,request_hash,name,email,details) VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT DO NOTHING RETURNING id',[id,kind,hash,name,email,details]);
    if (inserted.rowCount) {
      if (cv && cvBucket) {
        await storageRequest(cvBucket, details.cvKey, { bytes: cv, mime: 'application/pdf' });
      }
      await client.query("INSERT INTO website_mail(request_id,audience) VALUES($1,'staff'),($1,'customer')",[id]);
    }
    else {const duplicate=await client.query('SELECT request_hash FROM website_requests WHERE id=$1',[id]);if(duplicate.rows[0]?.request_hash!==hash){await client.query('ROLLBACK');res.status(409).json({message:'Please start a new submission.'});return;}}
    await client.query('COMMIT');res.status(inserted.rowCount?201:200).json({referenceId:id});
  }catch(err){await client.query('ROLLBACK');throw err;}finally{client.release();}
}));
website.post('/views',rateLimit({windowMs:60000,limit:90}),wrap(async(req,res)=>{
  const path=clean(req.body?.path);
  if(!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)?)?$/.test(path)||path.length>160){res.sendStatus(400);return;}
  await pool.query('INSERT INTO website_views(path) VALUES($1) ON CONFLICT(day,path) DO UPDATE SET views=website_views.views+1',[path]);res.sendStatus(204);
}));
website.use('/admin/website',requireAuth);
website.get('/admin/website/overview', wrap(async (req, res) => {
  const role = req.adminUser?.role;
  const can = (name: string) => role === 'Super Admin' || role === name;
  const { rows: [metrics] } = await pool.query(`
    SELECT
      CASE WHEN $1 THEN (SELECT count(*)::int FROM website_requests WHERE kind = 'inquiry' AND status != 'Closed') END AS "activeInquiries",
      CASE WHEN $1 THEN (SELECT count(*)::int FROM website_requests WHERE kind = 'meeting' AND status != 'Closed'
         AND meeting_confirmed_at IS NULL) END AS "meetingRequests",
      CASE WHEN $1 THEN (SELECT COALESCE(sum(views), 0)::int FROM website_views WHERE day >= current_date - 29) END AS "pageViews",
      CASE WHEN $2 THEN (SELECT count(*)::int FROM website_jobs WHERE status = 'Open') END AS "openJobs",
      CASE WHEN $2 THEN (SELECT count(*)::int FROM website_requests WHERE kind = 'application' AND status = 'New') END AS "newApplications",
      CASE WHEN $3 THEN (SELECT count(*)::int FROM blogs WHERE status = 'PUBLISHED'
         AND (published_at IS NULL OR published_at <= now())) END AS "publishedArticles"
  `, [can('Sales Lead'), can('HR Manager'), can('Content Editor')]);
  res.json({ metrics });
}));

website.post('/admin/website/meetings/:id/confirm', allowRoles('Sales Lead'), wrap(async (req, res) => {
  const id = String(req.params.id);
  if (!uuid.test(id)) { res.sendStatus(400); return; }
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows: [meeting] } = await client.query<{
      status: string;
      preferred_time: string | null;
      meeting_confirmed_at: Date | null;
    }>(`SELECT status, details->>'preferredTime' AS preferred_time, meeting_confirmed_at
        FROM website_requests WHERE id=$1 AND kind='meeting' FOR UPDATE`, [id]);
    if (!meeting) {
      await client.query('ROLLBACK');
      res.status(404).json({ message: 'Meeting request not found.' });
      return;
    }
    if (meeting.meeting_confirmed_at) {
      await client.query('COMMIT');
      res.sendStatus(204);
      return;
    }
    const time = Date.parse((meeting.preferred_time || '') + '+05:30');
    if (meeting.status === 'Closed' || !Number.isFinite(time) || time <= Date.now()) {
      await client.query('ROLLBACK');
      res.status(409).json({ message: 'This meeting is closed or the requested time has passed.' });
      return;
    }
    await client.query(`UPDATE website_requests
      SET meeting_confirmed_at=now(), meeting_confirmed_by=$2,
          status=CASE WHEN status='New' THEN 'Contacted' ELSE status END
      WHERE id=$1`, [id, req.adminUser?.id]);
    await client.query(`INSERT INTO website_mail(request_id, audience) VALUES ($1, 'meeting-confirmation')
      ON CONFLICT (request_id, audience) DO NOTHING`, [id]);
    await client.query('COMMIT');
    res.sendStatus(204);
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

website.get('/admin/website/analytics',allowRoles('Sales Lead'),wrap(async(_req,res)=>{
  const {rows}=await pool.query("SELECT path,sum(views)::int AS views FROM website_views WHERE day>=current_date-29 GROUP BY path ORDER BY views DESC");res.json({pages:rows});
}));
for(const [section,role,kinds,statuses] of [
  ['leads','Sales Lead',['inquiry','meeting'],['New','Contacted','Proposal Sent','Closed']],
  ['applications','HR Manager',['application'],['New','Shortlisted','Interview','Hired','Rejected']]
] as const){
  const path='/admin/website/'+section;
  website.get(path,allowRoles(role),wrap(async(_req,res)=>{
    
    const { rows } = await pool.query(`
      SELECT r.id, r.kind, r.name, r.email, r.details, r.status, r.created_at AS "receivedAt",
        r.meeting_confirmed_at AS "meetingConfirmedAt",
        COALESCE((
          SELECT jsonb_agg(jsonb_build_object('audience', m.audience, 'status',
            CASE
              WHEN m.sent_at IS NOT NULL THEN 'accepted'
              WHEN m.failed_at IS NOT NULL OR (m.attempts >= 8 AND m.available_at <= now()) THEN 'failed'
              WHEN NOT $2::boolean THEN 'setup_required'
              WHEN m.attempts > 0 THEN 'retrying'
              ELSE 'queued'
            END, 'sentAt', m.sent_at) ORDER BY m.id)
          FROM website_mail m WHERE m.request_id = r.id
            AND (m.sent_at IS NOT NULL OR $3::timestamptz IS NULL OR m.available_at >= $3)
        ), '[]'::jsonb) AS notifications
      FROM website_requests r WHERE r.kind=ANY($1::text[]) ORDER BY r.created_at DESC
    `, [kinds, mailConfigured(), mailStartAt()]);
    res.json({ records: rows });
  }));
  website.patch(path+'/:id',allowRoles(role),wrap(async(req,res)=>{
    if(!uuid.test(String(req.params.id))||!(statuses as readonly string[]).includes(req.body?.status)){res.sendStatus(400);return;}
    const result=await pool.query('UPDATE website_requests SET status=$1 WHERE id=$2 AND kind=ANY($3::text[])',[req.body.status,req.params.id,kinds]);res.sendStatus(result.rowCount?204:404);
  }));
  website.delete(path+'/:id',allowRoles(role),wrap(async(req,res)=>{
    const id=String(req.params.id);
    if(!uuid.test(id)){res.sendStatus(400);return;}
    const client=await pool.connect();
    try{
      await client.query('BEGIN');
      const {rows:[record]}=await client.query("SELECT details->>'cvKey' AS key FROM website_requests WHERE id=$1 AND kind=ANY($2::text[]) FOR UPDATE",[id,kinds]);
      if(!record){await client.query('ROLLBACK');res.sendStatus(404);return;}
      if(record.key){
        const bucket=getStorage('cv');
        if(bucket?.provider!=='railway'){await client.query('ROLLBACK');res.status(503).json({message:'Resume storage is unavailable. Nothing was deleted.'});return;}
        if(!/^applications\/[0-9a-f-]{36}-[0-9a-f]{64}\.pdf$/.test(record.key)){await client.query('ROLLBACK');res.status(409).json({message:'The resume key is invalid. Nothing was deleted.'});return;}
        await storageRequest(bucket,record.key,'DELETE');
      }
      await client.query('DELETE FROM website_mail WHERE request_id=$1',[id]);
      await client.query('DELETE FROM website_requests WHERE id=$1',[id]);
      await client.query('COMMIT');res.sendStatus(204);
    }catch(err){await client.query('ROLLBACK');throw err;}finally{client.release();}
  }));

}
website.get('/admin/website/applications/:id/cv', allowRoles('HR Manager'), wrap(async (req, res) => {
  const id = String(req.params.id);
  const bucket = getStorage('cv');
  if (!uuid.test(id) || bucket?.provider !== 'railway') { res.sendStatus(404); return; }
  const { rows } = await pool.query("SELECT details->>'cvKey' AS key FROM website_requests WHERE id=$1 AND kind='application'", [id]);
  if (!rows[0]?.key) { res.sendStatus(404); return; }
  const response = await storageRequest(bucket, rows[0].key);
  if (!response.ok) { await response.body?.cancel(); res.sendStatus(404); return; }
  res.attachment('art-media-application.pdf');
  res.set('Cache-Control', 'private, no-store');
  res.type('application/pdf').setHeader('X-Content-Type-Options', 'nosniff');
  res.send(Buffer.from(await response.arrayBuffer()));
}));
website.get('/admin/website/jobs',allowRoles('HR Manager'),wrap(async(_req,res)=>{
  res.json({jobs:(await pool.query('SELECT '+publicJobFields+' FROM website_jobs ORDER BY posted_at DESC')).rows});
}));
website.put('/admin/website/jobs/:id',allowRoles('HR Manager'),wrap(async(req,res)=>{
  const id=String(req.params.id);const {title,department,location,type,description,status}=req.body;
  if(!uuid.test(id)||![title,department,location,type,description].every(v=>typeof v==='string'&&v.trim()&&v.length<=5000)||!['Open','Paused','Closed'].includes(status)){res.status(400).json({error:'Complete every job field.'});return;}
  await pool.query(`INSERT INTO website_jobs(id,title,department,location,employment_type,description,status) VALUES($1,$2,$3,$4,$5,$6,$7)
  ON CONFLICT(id) DO UPDATE SET title=excluded.title,department=excluded.department,location=excluded.location,employment_type=excluded.employment_type,description=excluded.description,status=excluded.status`,[id,title,department,location,type,description,status]);res.sendStatus(204);
}));

website.delete('/admin/website/jobs/:id',allowRoles('HR Manager'),wrap(async(req,res)=>{
  const id=String(req.params.id);
  if(!uuid.test(id)){res.sendStatus(400);return;}
  const result=await pool.query('DELETE FROM website_jobs WHERE id=$1',[id]);res.sendStatus(result.rowCount?204:404);
}));

website.get('/admin/website/cal-bookings', allowRoles('Sales Lead'), wrap(async (_req, res) => {
  const apiKey = process.env.CAL_API_KEY?.trim();
  res.set('Cache-Control', 'no-store');

  if (!apiKey) {
    res.json({ configured: false, bookings: [] });
    return;
  }

  try {
    const bookings = await listCalBookings(apiKey);
    res.json({ configured: true, source: 'v2', bookings });
  } catch (error) {
    res.status(502).json({
      message: error instanceof CalBookingsError
        ? error.message
        : 'Cal.com could not be reached. Try refreshing the calendar.',
    });
  }
}));
