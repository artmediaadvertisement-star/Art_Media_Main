# ART MEDIA ADS (P) LIMITED — Universal Agent & Developer Instructions

> **Drop this file at the root of the `art-media` repository as `AGENTS.md` (and optionally mirror or symlink to `.antigravity/rules.md`).**  
> Every developer and AI coding agent working on `web/`, `admin/`, or `api/` MUST read and follow this document before writing code.

---

## 1. Company & Brand Context

- **Company:** Art Media Ads (P) Limited (established **1997** by **Mr. Sunil Sethi**)
- **Headquarters:** D-102, Krishna Nagari, S.V. Road, Borivali West, Mumbai – 400092, Maharashtra, India
- **Contact:** `+91 22 2806 5555` | `022-28619595` | `info@artmediaadvt.com` | `https://artmediaadvt.com`
- **Business Positioning:** Mumbai-based **media-owner company and 360° advertising agency** with 25+ years of experience.
  - **Outdoor Advertising (OOH):** 40+ premium locations across Mumbai city & suburbs (airports, railway stations, bus stations, highways, metro transit, billboards, digital street boards).
  - **Indoor Advertising:** 20+ locations across malls, corporate offices, hotels, and restaurants.
  - **Digital Marketing:** Pan-India SEO, keyword research, paid ad planning/execution, social media curation, festive promotions, lead generation.
  - **Events & Entertainment:** B2B/B2C conferences & exhibitions (Maharashtra & Delhi), corporate meets, live musical/star nights, award shows, celebrity management.
- **Notable Clients:** Reliance, State Bank of India, Bank of Baroda, LIC, Union Bank, Central Bank, New India Assurance, Airtel, Star TV, Zee TV, Sony TV, Kalpataru, Rustomjee, Ruparel, Dosti, Dynamix, RNA, Sai Service, Tirumala.

---

## 2. Repository Architecture (Strict Folder Separation)

This repository uses a **3-app multi-folder structure** inside one Git repo. Each folder has its **own `package.json`** and independent deployment target.

```text
art-media/
├── AGENTS.md               # This file (single source of truth for all agents/devs)
├── web/                    # Main public website (Next.js App Router + TypeScript + Tailwind)
├── admin/                  # Subdomain admin panel (React + Vite + TypeScript + Ant Design)
├── api/                    # Backend REST API (Node.js + Express + TypeScript + PostgreSQL)
└── shared/                 # Optional shared TypeScript interfaces/DTOs (Blog, Career, Lead, Analytics)
```

### Hard Architectural Rules
1. **Never install Ant Design (`antd`) in `web/`.** Keep `web/` lightweight for SEO, GEO, and Core Web Vitals. Ant Design is exclusively for `admin/`.
2. **Never connect directly to the database from `web/` or `admin/`.** All reads/writes go through `api/`.
3. **No cache layer for v1.** Keep data flow direct between Express (`api/`) and PostgreSQL.
4. **Media uploads always go to Cloudflare R2** (billboard WebP galleries, campaign images, videos) via `api/` upload endpoints—never store user/admin uploads on local server disk.
5. **Never commit secrets or `.env` files.** Every app must maintain an up-to-date `.env.example`.

---

## 3. Tech Stack & Hosting Map

| App | Domain | Stack | Hosting |
| :--- | :--- | :--- | :--- |
| **`web/`** | `artmediaadvt.com` | Next.js (App Router), TypeScript, Tailwind CSS | **Cloudflare Workers** (unlimited bandwidth) |
| **`admin/`** | `admin.artmediaadvt.com` | React, Vite, TypeScript, **Ant Design (`antd`)**, React Router, Axios | **Cloudflare Pages / Workers** |
| **`api/`** | `api.artmediaadvt.com` | Node.js, Express, TypeScript, PostgreSQL (Prisma/Drizzle), JWT Auth | **Railway** ($5 Hobby Plan) |
| **Media** | R2 Public/CDN URL | **Cloudflare R2** (10 GB free/month, WebP galleries & videos) | Cloudflare R2 |
| **Email** | Transactional | **Resend** (preferred, 3,000/mo free; Brevo fallback) | Resend |
| **Scheduling** | Optional | **Cal.com** (preferred free) / Calendly embed | Cal.com |

---

## 4. Brand Design System (Mandatory Visual Tokens)

All UI work across `web/` and `admin/` must stay consistent with the official **ART MEDIA ADS (P) LIMITED** brand blue (`#1668B2`).

### Color Tokens
- **Primary Brand Blue:** `#1668B2` (CTAs, active states, accents)
- **Brand Hover / Deep Blue:** `#10518C`
- **Soft Blue Tint:** `#EEF5FC` (eyebrow pills, subtle badges, hover fills)
- **Pure Canvas White:** `#FFFFFF` (80% of public page surfaces)
- **Secondary Surface:** `#F6F8FB` (alternating sections, cards, inputs)
- **Dark Accent Band / Footer:** `#080D18` / `#090D16` (Mumbai night skyline footer & high-impact stats bands)
- **Luminous Sky Highlight (Dark UI only):** `#38BDF8`
- **Primary Text:** `#0A0A0A`
- **Secondary Body Text:** `#4B5563`
- **Muted Meta Text:** `#6B7280`
- **Subtle Border:** `#E5E7EB`

### Typography (Strict Site-Wide Rule)
- **Main Website (`web/`) — use ONLY these 2 fonts (loaded via Fontshare in `web/src/app/globals.css`):**
  - Display / Headlines / Accent Text: **`Clash Grotesk`** (400, 500, 600, 700 — `--font-display`, `--font-serif-accent`, `.font-display`, `.font-serif-accent`)
  - Body, UI & Mono: **`General Sans`** (400, 500, 600, 700 — `--font-sans`, `--font-mono`, `body`)
  - **Do NOT use `Syne`, `Manrope`, `Instrument Serif`, `Arial`, `Georgia`, or any other font anywhere in `web/`.**
- **Admin Panel (`admin/`):**
  - Wrap root app in Ant Design `<ConfigProvider>` with `token.colorPrimary = '#1668B2'`, `token.borderRadius = 10`, and `token.fontFamily = "'General Sans', system-ui, sans-serif"`.

### Signature Brand UI Elements (`web/`)
- **Preloader:** Kinetic word-and-visual video-style preloader on `#FFFFFF` (`MAKE` → Billboard → `YOUR` → Digital Board → `BRAND` [blue beat] → Metro Train → `STAND OUT.` → official logo lock-in → upward curtain reveal). Show once per session (`sessionStorage`) so repeat navigation stays instant.
- **Footer:** Deep obsidian-midnight (`#080D18`) panoramic **Mumbai night skyline & Bandra-Worli Sea Link** footer with official logo in a crisp white pill badge, `#1668B2` / `#38BDF8` icons and accents, 4 service links, quick links, real Mumbai contact details, and social links.

---

## 5. Complete Functional Scope

### A. Main Website (`web/`) — 14 Required Deliverables
1. **Home / Landing Page:** Kinetic preloader, hero with brand value proposition, service pillars, featured OOH showcase, client logo marquee, impact stats, CTA band.
2. **About Us:** Founder (**Sunil Sethi**), company journey since **1997**, mission & vision, 24/7 on-field support philosophy.
3. **Our Solutions:** Dedicated coverage for all 4 pillars — Outdoor Advertising (OOH), Indoor Advertising, Digital Marketing, Events & Entertainment.
4. **Projects:** Filterable portfolio of previous brands & campaigns (WebP galleries + videos served from Cloudflare R2).
5. **Awards & Recognitions:** Clean showcase grid of industry awards and milestones.
6. **Sponsored Events:** Highlights of events, exhibitions, and entertainment shows sponsored/executed.
7. **Contact Us:** Inquiry form (persisted via `api/` + confirmation email via **Resend**), Mumbai office details, optional **Cal.com** meeting scheduler embed.
8. **CSR (Charity):** Social impact & community initiatives section/page.
9. **Careers:** Live job openings fetched from `api/` + job application form (resume upload to Cloudflare R2).
10. **Blogs:** Structured blog listing & rich article pages fetched from `api/` (only `status = PUBLISHED` publicly visible; supports secure draft preview route for admins).
11. **Privacy Policy:** Clean legal documentation page.
12. **Cookies Policy & Consent Banner:** Lightweight cookie notice + policy page.
13. **Header, Footer & Pop-ups:** Sticky clean navbar, Mumbai skyline footer, non-intrusive inquiry/campaign CTA pop-up.
14. **SEO, GEO & Indexing Optimizations:** Per-page metadata (`generateMetadata`), OpenGraph/Twitter cards, dynamic `sitemap.xml`, `robots.txt`, JSON-LD structured data (`Organization`, `LocalBusiness`, `Article`, `JobPosting`), semantic HTML, and AI-search (GEO) clarity.

### B. Subdomain Admin Panel (`admin/` — `admin.artmediaadvt.com`)
Built with **React + Vite + Ant Design**:
1. **Secured Admin Login:**
   - Strictly restricted to whitelisted/pre-seeded users in the database (no public self-signup).
   - JWT/HTTP-only cookie session handling, protected routes, auto-redirect on `401`.
2. **Structured Blog Management + Pre-Publish Preview:**
   - Create, edit, delete, and toggle status (`DRAFT` / `PUBLISHED`).
   - Structured fields: Title, Slug, Cover Image (uploaded to Cloudflare R2 as WebP), Category/Tags, SEO Meta Title/Description, Rich/Structured Content blocks.
   - **Preview Before Publishing:** Opens a live rendered preview matching `web/` styling before setting status to `PUBLISHED`.
3. **Careers Management & Applicant Data Access:**
   - Post, edit, close, or delete job openings.
   - View, filter, search, and export applicant submissions (with direct links to uploaded resumes in R2).
4. **Website Analytics & Visitor Counts:**
   - Clean Ant Design dashboard cards & charts showing total/unique visitors, page views, top pages, and date-range filters backed by `api/` analytics data.
5. **Contact Us Form Submissions & Data Summarization:**
   - Searchable/filterable Ant Design table of all Contact Us leads (`New`, `Contacted`, `Closed`).
   - Quick summary metrics (leads by service type, leads this week/month, response status) and optional one-click email follow-up trigger via **Resend**.

### C. Backend API (`api/` — `api.artmediaadvt.com`)
Built with **Node.js + Express + TypeScript + PostgreSQL**:
- **Auth:** `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me` (bcrypt password hashing, rate-limited login, RBAC middleware for admin routes).
- **Blogs:** `GET /api/blogs` (public published), `GET /api/blogs/:slug`, `GET /api/admin/blogs` (all), `POST/PUT/DELETE /api/admin/blogs/:id`, `GET /api/admin/blogs/:id/preview`.
- **Careers:** `GET /api/careers` (active), `POST /api/careers/:id/apply`, `GET/POST/PUT/DELETE /api/admin/careers`, `GET /api/admin/applicants`.
- **Contacts & Leads:** `POST /api/contact` (saves to DB + sends notification/confirmation via Resend), `GET /api/admin/contacts`, `PATCH /api/admin/contacts/:id/status`, `GET /api/admin/contacts/summary`.
- **Analytics:** `POST /api/analytics/track` (lightweight page-view beacon from `web/`), `GET /api/admin/analytics/overview`.
- **Media Uploads:** `POST /api/admin/uploads` (validates file type/size, optimizes/uploads to **Cloudflare R2**, returns public R2 URL).

---

## 6. Multi-Developer & Multi-Agent Collaboration Rules

1. **Stay strictly inside your assigned folder (`web/`, `admin/`, or `api/`).** Do not modify files in another app unless coordinating a shared contract change.
2. **Contract-First API Changes:** Whenever an `api/` agent adds or modifies an endpoint or payload shape, update `api/API_CONTRACT.md` (and `shared/types.ts` if present) in the same commit so `web/` and `admin/` agents stay in sync.
3. **Branch Naming:**
   - `feat/admin-<module>` (e.g., `feat/admin-blogs`, `feat/admin-auth`)
   - `feat/web-<page>` (e.g., `feat/web-home`, `feat/web-projects`)
   - `feat/api-<domain>` (e.g., `feat/api-contacts`, `feat/api-r2-uploads`)
4. **CORS & Subdomain Security:** `api/` must explicitly allow origins `https://artmediaadvt.com`, `https://www.artmediaadvt.com`, `https://admin.artmediaadvt.com`, plus local dev ports (`http://localhost:3000` for `web`, `http://localhost:5173` for `admin`).
5. **Code Quality:** TypeScript strict mode enabled, zero `any` leaks on API DTOs, proper loading/error/empty states on every Ant Design table and Next.js page, and responsive mobile-first layouts across all public pages.
6. **Before Finishing Any Task:** Run the app's typecheck/build (`npm run build`) inside your target folder and confirm zero TypeScript or bundler errors.
