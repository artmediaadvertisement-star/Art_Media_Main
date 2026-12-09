import { createHash } from 'node:crypto';
import { Router, type RequestHandler } from 'express';
import rateLimit from 'express-rate-limit';
import { pool } from '../db.js';
import { requireAuth, allowRoles } from '../middleware/auth.js';
import { bucketConfigured, r2Request } from '../r2.js';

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
  res.json({ pdfUpload: bucketConfigured(process.env.R2_PRIVATE_CV_BUCKET) });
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
  const keys=kind==='application'?['jobId','profile','qualification','phone','resumeUrl','message']:['companyName','phone','vertical','dealPreference','cityOrMarket','message','preferredTime'];
  const details:Record<string,string>={};
  for(const key of keys){const val=clean(body[key]);if(val.length>(key==='message'?5000:key==='resumeUrl'?2000:250)){res.status(400).json({message:'One of the fields is too long.'});return;}details[key]=val;}
  let cv: Buffer | undefined;
  const cvBucket = process.env.R2_PRIVATE_CV_BUCKET;
  if (kind === 'application') {
    if (typeof body.cvBase64 === 'string' && body.cvBase64) {
      if (!cvBucket || !bucketConfigured(cvBucket)) {
        res.status(503).json({ message: 'PDF upload is unavailable. Please use a read-only CV link.' });
        return;
      }
      cv = Buffer.from(body.cvBase64, 'base64');
      if (cv.length > 3 * 1024 * 1024 || cv.subarray(0, 5).toString('ascii') !== '%PDF-') {
        res.status(400).json({ message: 'Choose a valid PDF of 3 MB or less.' });
        return;
      }
      const digest = createHash('sha256').update(cv).digest('hex');
      details.cvKey = 'applications/' + id + '-' + digest + '.pdf';
      details.resumeUrl = '';
    }
    const validLink = /^https:\/\/[^\s/]+\//i.test(details.resumeUrl);
    if (!details.profile || !details.qualification || !details.phone || (!cv && !validLink)) {
      res.status(400).json({ message: 'Provide a profile, qualification, phone number and CV.' });
      return;
    }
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
        await r2Request(cvBucket, details.cvKey, { bytes: cv, mime: 'application/pdf' });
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
website.get('/admin/website/analytics',allowRoles('Sales Lead'),wrap(async(_req,res)=>{
  const {rows}=await pool.query("SELECT path,sum(views)::int AS views FROM website_views WHERE day>=current_date-29 GROUP BY path ORDER BY views DESC");res.json({pages:rows});
}));
for(const [section,role,kinds,statuses] of [
  ['leads','Sales Lead',['inquiry','meeting'],['New','Contacted','Proposal Sent','Closed']],
  ['applications','HR Manager',['application'],['New','Shortlisted','Interview','Hired','Rejected']]
] as const){
  const path='/admin/website/'+section;
  website.get(path,allowRoles(role),wrap(async(_req,res)=>{
    const {rows}=await pool.query('SELECT id,kind,name,email,details,status,created_at AS "receivedAt" FROM website_requests WHERE kind=ANY($1::text[]) ORDER BY created_at DESC',[kinds]);res.json({records:rows});
  }));
  website.patch(path+'/:id',allowRoles(role),wrap(async(req,res)=>{
    if(!uuid.test(String(req.params.id))||!(statuses as readonly string[]).includes(req.body?.status)){res.sendStatus(400);return;}
    const result=await pool.query('UPDATE website_requests SET status=$1 WHERE id=$2 AND kind=ANY($3::text[])',[req.body.status,req.params.id,kinds]);res.sendStatus(result.rowCount?204:404);
  }));
}
website.get('/admin/website/applications/:id/cv', allowRoles('HR Manager'), wrap(async (req, res) => {
  const id = String(req.params.id);
  const bucket = process.env.R2_PRIVATE_CV_BUCKET;
  if (!uuid.test(id) || !bucket || !bucketConfigured(bucket)) { res.sendStatus(404); return; }
  const { rows } = await pool.query("SELECT details->>'cvKey' AS key FROM website_requests WHERE id=$1 AND kind='application'", [id]);
  if (!rows[0]?.key) { res.sendStatus(404); return; }
  const response = await r2Request(bucket, rows[0].key);
  res.attachment('art-media-application.pdf');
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
