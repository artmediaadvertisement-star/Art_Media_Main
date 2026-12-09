# Art Media website

The `web`, `api` and `admin` applications run independently. Use Node.js 24 and a local PostgreSQL database for the full review.

1. Copy `api/.env.example` to `api/.env`. Set `DATABASE_URL` for an empty local database. Choose a private `JWT_SECRET` of at least 32 characters and set a bootstrap admin email and password of at least 16 characters.
2. Copy `web/.env.example` to `web/.env.local`. Use `http://localhost:4000` for the local API.
3. Run `npm ci` and `npm run dev` in each of `api`, `web` and `admin`. Open `http://localhost:3000` for the public site and `http://localhost:5173` for admin.

## Integrations

- Set `CAL_BOOKING_OPTIONS` with one label and Cal.com booking URL separated by `|` on each line. The site accepts personal event links such as `https://cal.com/handle/event` and team event links such as `https://cal.com/team/handle/event`. The native form records a preferred time in IST. Sales can confirm it from the inquiries desk after checking availability. This queues an email and staff can coordinate joining details by reply.
- Set `CAREERS_FORM_URL` to open an approved Google Form. The built-in application uses CV links by default and also accepts PDF files when a private R2 bucket is configured. External Google Form submissions stay in Google Forms.
- Configure `RESEND_API_KEY`, a verified `MAIL_FROM`, `LEADS_EMAIL` and `CAREERS_EMAIL` in the API. The database retains requests and the email queue during provider outages. The admin shows queued, retrying, provider-accepted, failed and sender-setup states.
- Set the R2 account credentials and public blog image bucket and URL in the API. Use a separate private R2 bucket for applications and grant the API access to both. Only authorised hiring staff can download PDF files via the admin.
- The optional local review gallery uses `NEXT_PUBLIC_INCLUDE_CAMPAIGN_PHOTOS=true` and the designated WebP files under `public/media/portfolio`. The repository build includes the existing media files.

The Website verification workflow builds all three applications and verifies the website against an isolated PostgreSQL instance.
