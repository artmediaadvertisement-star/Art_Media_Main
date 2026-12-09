export const intakeSchema = `
CREATE TABLE IF NOT EXISTS website_jobs (
  id uuid PRIMARY KEY, title text NOT NULL, department text NOT NULL,
  location text NOT NULL, employment_type text NOT NULL, description text NOT NULL,
  status text NOT NULL CHECK (status IN ('Open','Paused','Closed')),
  posted_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS website_requests (
  id uuid PRIMARY KEY, kind text NOT NULL CHECK (kind IN ('inquiry','meeting','application')),
  request_hash text NOT NULL, name text NOT NULL, email text NOT NULL,
  details jsonb NOT NULL, status text NOT NULL DEFAULT 'New',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS website_mail (
  id bigserial PRIMARY KEY, request_id uuid NOT NULL REFERENCES website_requests(id),
  audience text NOT NULL, attempts int NOT NULL DEFAULT 0, available_at timestamptz DEFAULT now(),
  sent_at timestamptz, UNIQUE(request_id,audience)
);
ALTER TABLE website_requests ADD COLUMN IF NOT EXISTS meeting_confirmed_at timestamptz;
ALTER TABLE website_requests ADD COLUMN IF NOT EXISTS meeting_confirmed_by integer;
ALTER TABLE website_mail ADD COLUMN IF NOT EXISTS failed_at timestamptz;
CREATE INDEX IF NOT EXISTS website_mail_next_attempt ON website_mail(available_at, id)
  WHERE sent_at IS NULL AND failed_at IS NULL;
CREATE TABLE IF NOT EXISTS website_views (
  day date NOT NULL DEFAULT current_date, path text NOT NULL, views bigint NOT NULL DEFAULT 1,
  PRIMARY KEY(day,path)
);`;
