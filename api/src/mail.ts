import { pool } from './db.js';

// Claim one item at a time. An expired lease can be retried by another worker.
// A stable provider idempotency key covers a crash after delivery and before acknowledgement.
async function deliverOne() {
  const { RESEND_API_KEY, MAIL_FROM, LEADS_EMAIL, CAREERS_EMAIL } = process.env;
  if (!RESEND_API_KEY || !MAIL_FROM) return false;
  const { rows } = await pool.query(`
    UPDATE website_mail SET attempts=attempts+1,available_at=now()+interval '2 minutes'
    WHERE id=(SELECT id FROM website_mail WHERE sent_at IS NULL AND attempts<8 AND available_at<=now()
      ORDER BY available_at,id LIMIT 1 FOR UPDATE SKIP LOCKED) RETURNING *
  `);
  const mail = rows[0];
  if (!mail) return false;
  const { rows: requests } = await pool.query('SELECT * FROM website_requests WHERE id=$1',[mail.request_id]);
  const entry = requests[0];
  const staff = mail.audience === 'staff';
  const inbox = (entry.kind === 'application' ? CAREERS_EMAIL : LEADS_EMAIL) || 'info@artmediaadvt.com';
  const reference = entry.id;
  const subject = staff ? 'New Art Media ' + entry.kind : 'Art Media received your ' + entry.kind;
  const text = staff ? ['Reference: '+reference,'Name: '+entry.name,'Email: '+entry.email,
    ...Object.entries(entry.details).filter(([k])=>k!=='cvKey').map(([key,value])=>key+': '+String(value))].join('\n')
    : 'Thank you for contacting Art Media. Your reference is '+reference+'. Our team will review your '+entry.kind+'.'+(entry.kind==='meeting'?' Your meeting time is pending confirmation.':'');
  const response = await fetch('https://api.resend.com/emails',{method:'POST',signal:AbortSignal.timeout(12000),
    headers:{Authorization:'Bearer '+RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'artmedia-'+reference+'-'+mail.audience},
    body:JSON.stringify({from:MAIL_FROM,to:[staff?inbox:entry.email],reply_to:staff?entry.email:inbox,subject,text})});
  if (response.ok) await pool.query('UPDATE website_mail SET sent_at=now() WHERE id=$1',[mail.id]);
  return true;
}

export function startEmailWorker() {
  let running=false;
  const tick=async()=>{if(running)return;running=true;
    try { for(let n=0;n<10;n++){if(!await deliverOne())break;} }
    catch { console.error('Website notification delivery will retry.'); }
    finally {running=false;}
  };
  void tick();setInterval(tick,15000).unref();
}
