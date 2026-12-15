import { pool } from './db.js';
import { websiteReceipt } from './mailTemplates.js';

interface MailJob {
  id: string;
  request_id: string;
  audience: 'staff' | 'customer' | 'meeting-confirmation';
  attempts: number;
}

interface WebsiteRequest {
  id: string;
  kind: 'inquiry' | 'meeting' | 'application';
  name: string;
  email: string;
  details: Record<string, string>;
}

const maxAttempts = 8;

function mailSettings() {
  const { RESEND_API_KEY, MAIL_FROM } = process.env;
  return RESEND_API_KEY && MAIL_FROM ? { apiKey: RESEND_API_KEY, from: MAIL_FROM } : null;
}

export function mailConfigured() {
  return mailSettings() !== null;
}

// On the first rollout, only jobs queued at or after this time should send.
export function mailStartAt(): string | null {
  const value = process.env.MAIL_DELIVERY_START_AT;
  if (!value) return null;
  const time = Date.parse(value);
  if (!Number.isFinite(time)) throw new Error('MAIL_DELIVERY_START_AT must be an ISO timestamp.');
  return new Date(time).toISOString();
}

function buildMessage(entry: WebsiteRequest, audience: MailJob['audience']) {
  const { LEADS_EMAIL, CAREERS_EMAIL } = process.env;
  const inbox = (entry.kind === 'application' ? CAREERS_EMAIL : LEADS_EMAIL) || 'info@artmediaadvt.com';
  const reference = 'Reference: ' + entry.id;

  if (audience === 'meeting-confirmation') {
    const time = new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Kolkata',
    }).format(new Date(entry.details.preferredTime + '+05:30'));
    return {
      to: [entry.email], reply_to: inbox, subject: 'Your Art Media meeting is confirmed',
      text: ['Your meeting is confirmed for ' + time + ' IST.', reference, 'Reply to this email to coordinate joining details or request a change.'].join('\n\n'),
    };
  }

  if (audience === 'staff') {
    return {
      to: [inbox], reply_to: entry.email, subject: 'New Art Media ' + entry.kind,
      text: ['A new ' + entry.kind + ' is ready in the Art Media admin.', reference, 'Name: ' + entry.name].join('\n'),
    };
  }

  return {
    to: [entry.email],
    reply_to: inbox,
    ...websiteReceipt(entry.kind, entry.id),
  };
}

// Claim one job atomically across workers. A stable provider key covers retry
// after an ambiguous response or a worker crash following provider acceptance.
export async function deliverNextWebsiteEmail(send: typeof fetch = fetch): Promise<boolean> {
  const config = mailSettings();
  if (!config) return false;

  const { rows: [job] } = await pool.query<MailJob>(`
    UPDATE website_mail SET attempts=attempts+1, available_at=now()+interval '2 minutes'
    WHERE id=(
      SELECT id FROM website_mail
      WHERE sent_at IS NULL AND failed_at IS NULL AND attempts < $1 AND available_at <= now()
        AND ($2::timestamptz IS NULL OR available_at >= $2)
      ORDER BY available_at, id LIMIT 1 FOR UPDATE SKIP LOCKED
    ) RETURNING id, request_id, audience, attempts
  `, [maxAttempts, mailStartAt()]);
  if (!job) return false;

  const { rows: [entry] } = await pool.query<WebsiteRequest>(
    'SELECT id, kind, name, email, details FROM website_requests WHERE id=$1', [job.request_id],
  );
  const message = buildMessage(entry, job.audience);
  let response: Response | undefined;
  try {
    response = await send('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(12000),
      headers: {
        Authorization: 'Bearer ' + config.apiKey,
        'Content-Type': 'application/json',
        'Idempotency-Key': 'artmedia-' + entry.id + '-' + job.audience,
      },
      body: JSON.stringify({ from: config.from, ...message }),
    });
  } catch {
    // An ambiguous transport failure can be retried with the same provider key.
  }

  if (response?.ok) {
    await pool.query('UPDATE website_mail SET sent_at=now() WHERE id=$1', [job.id]);
  } else if (
    job.attempts >= maxAttempts ||
    (response && response.status < 500 && response.status !== 429 && response.status !== 409)
  ) {
    await pool.query('UPDATE website_mail SET failed_at=now() WHERE id=$1', [job.id]);
  } else {
    const seconds = Math.min(3600, 120 * 2 ** (job.attempts - 1));
    await pool.query("UPDATE website_mail SET available_at=now()+$2*interval '1 second' WHERE id=$1", [job.id, seconds]);
  }
  return true;
}

export function startEmailWorker() {
  let running = false;
  const tick = async () => {
    if (running) return;
    running = true;
    try {
      for (let count = 0; count < 10; count++) {
        if (!await deliverNextWebsiteEmail()) break;
      }
    } catch {
      console.error('Website notification processing will retry.');
    } finally {
      running = false;
    }
  };
  void tick();
  setInterval(tick, 15000).unref();
}
