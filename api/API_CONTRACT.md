# Art Media Ads (P) Limited - API Contract

Base URL (local): `http://localhost:4000`  
Base URL (prod): `https://api.artmediaadvt.com`

## Auth (`/api/auth`)

### `POST /api/auth/signup`
Registers a new admin access request with `status = "Pending"`.
- **Body:** `{ fullName: string, email: string, password: string }`
- **201:** `{ message: string, user: { id, name, email, role, status, created_at } }`
- **409:** `{ error: string }`

### `POST /api/auth/login`
Authenticates an `Active` admin user and issues a JWT (`Authorization: Bearer` + HTTP-only cookie).
- **Body:** `{ email: string, password: string, remember?: boolean }`
- **200:** `{ token: string, user: AdminProfile }`
- **401 / 403:** `{ error: string }` (Pending accounts receive `403` `"Your account is waiting for admin approval."`)

### `POST /api/auth/logout`
Clears auth cookie.

### `GET /api/auth/me` *(Requires Auth)*
Returns `{ user: AdminProfile }`.

### `PATCH /api/auth/me` *(Requires Auth)*
Updates current admin profile (`name`, `avatarUrl`, `salutation`).

## Team Management (`/api/admin/team`) *(Requires Auth)*

### `GET /api/admin/team`
Returns `{ members: TeamMember[] }` ordered with `Pending` requests first.

### `PATCH /api/admin/team/:id/approve`
Sets `status = "Active"` (and optionally updates `role`).

### `PATCH /api/admin/team/:id/role`
Updates `role` (`Super Admin | Content Editor | HR Manager | Sales Lead`).

### `DELETE /api/admin/team/:id`
Deletes a team member (cannot delete self).

## Blogs (`/api/blogs` & `/api/admin/blogs`)

### `GET /api/blogs` & `GET /api/blogs/:slug` *(Public)*
Returns only `status = 'PUBLISHED'` articles with structured `blocks: BlogBlock[]`.

### `GET /api/admin/blogs` *(Requires Auth)*
Supports optional `search`, `status`, and `category` query parameters.

### `GET /api/admin/blogs/:id` | `POST /api/admin/blogs` | `PUT /api/admin/blogs/:id` | `PATCH /api/admin/blogs/:id/status` | `DELETE /api/admin/blogs/:id` *(Requires Auth)*
Full CRUD and status transitions (`DRAFT | SCHEDULED | PUBLISHED`) for structured JSON-block blog articles.

## Media Uploads (`/api/admin/uploads`) *(Requires Auth)*
Validates image upload payloads and returns `{ url, fileName, storage }` with `storage` set to `railway` or `r2`.

`GET /api/media/:fileName` serves validated article images from the Railway media bucket by generated filename. It does not have access to the separate CV bucket. Responses use `Cache-Control: no-store`.

## Website and operations

| Method and path | Access and behavior |
| --- | --- |
| `POST /api/contact` | Public. Accepts an inquiry or manual meeting request. Requires a UUID `requestId`, `fullName`, `email` and `message`. A meeting also requires a future `preferredTime` as `YYYY-MM-DDTHH:mm` in IST. Accepts optional company, service, deal preference, city and phone details. Returns `{ referenceId }` with 201 on creation and 200 on an identical retry. Returns 409 if the request ID is reused with different data. |
| `GET /api/careers`, `GET /api/careers/:id` | Public. Returns open jobs only. Closed or missing jobs return 404 on the detail endpoint. |
| `GET /api/careers/settings` | Public. Returns `{ pdfUpload: boolean }` for private CV storage availability. |
| `POST /api/careers/applications` | Public. Accepts a request ID, contact and qualification details, profile, optional open job ID and an HTTPS CV link or supported base64 PDF. Returns the same receipt shape as contact. |
| `POST /api/views` | Public. Counts a validated pathname from a consented browser. Returns 204. |
| `GET /api/admin/website/overview` | Authenticated. Returns `{ metrics: WebsiteOverviewMetrics }`. Inaccessible counts are null. Page views are consented activity for the last 30 days. Other counts reflect current records. |
| `GET /api/admin/website/leads`, `GET /api/admin/website/applications` | Sales Lead or HR Manager respectively, with Super Admin access to both. Returns `{ records }` with `meetingConfirmedAt` and `notifications: WebsiteNotification[]`. An accepted email was accepted by Resend. Inbox delivery is separate. |
| `PATCH /api/admin/website/leads/:id`, `PATCH /api/admin/website/applications/:id` | Access matches the list endpoint. Updates workflow status via `{ status }` and returns 204. |
| `POST /api/admin/website/meetings/:id/confirm` | Sales Lead or Super Admin. Confirms the stored requested time and queues one email atomically. Returns 204 for first or repeated confirmation, 404 for a missing meeting and 409 for an unconfirmed past or closed request. Staff coordinates calendar availability and joining details. Cal.com manages its own bookings. |
| `GET /api/admin/website/cal-bookings` | Sales Lead or Super Admin. Returns `{ configured: true, source: "v2", bookings }` for the Cal.com account set by `CAL_API_KEY`, `{ configured: false, bookings: [] }` when the key is absent, or 502 with a `message` when Cal.com cannot return bookings. Times are ISO 8601 strings. |
| `GET /api/admin/website/jobs`, `PUT /api/admin/website/jobs/:id` | HR Manager or Super Admin. Lists or upserts job openings, including their publication status. |
| `GET /api/admin/website/applications/:id/cv` | HR Manager or Super Admin. Streams the stored private PDF as an attachment. |

The email worker queues customer receipts, staff notifications and sales-confirmed meeting emails. Retries are bounded and reuse the same provider idempotency key. The email queue remains visible if sender credentials are unavailable.

## Campaign gallery

| Route | Behavior |
| --- | --- |
| `GET /api/gallery?service=outdoor-media` | Returns `{ images }` with published gallery metadata. Omit `service` to list all images. Use each item's `imagePath` on the same API origin. |
| `GET /api/gallery/:id/image` | Streams a published WebP from private media storage. Returns 404 for missing and removed images. |
| `GET /api/admin/gallery` | Super Admin or Content Editor. Lists active and archived images. |
| `POST /api/admin/gallery` | Same roles. Send `title, imageAlt, summary, category, categoryLabel, industry, services, dataUrl`. Accepts a WebP data URL up to 3 MB. Returns 201 for a new image and 200 for an identical existing image. |
| `PATCH /api/admin/gallery/:id` | Same roles. Updates the metadata and solution assignments. |
| `DELETE /api/admin/gallery/:id` | Same roles. Archives the image from public galleries while retaining its object for restoration. |


### Managed gallery library
- Public `GET /api/gallery/sections?group=transit-media`: returns all matching sections, each with ordered images and independent coverId (newest image fallback). Empty section is authoritative; no-store.
- Public `GET /api/gallery?section=transit-media:bqs`: filter by exact section; legacy service filter remains supported.
- Admin `GET /api/admin/gallery`: all images, including archived, with placements (section, positionAt, isCover), awardYear/awardLabel, storage status.
- Admin POST: add `sections: string[]`, optional `thumbnailDataUrl` (WebP <=150 KB) and awardYear/awardLabel for awards. Duplicate content attaches to requested section without creating another object.
- Admin PATCH: metadata plus sections replaces memberships without resetting retained placement dates. Action payloads: `{action:"cover",section,enabled:true|false}`, `{action:"move-top",section}`, `{action:"unassign",section}`, `{action:"restore"}`.
- Admin DELETE archives an image from all public galleries; stored objects and metadata remain recoverable.
- Legacy static gallery manifest is seeded once; verified content is copied to existing media bucket asynchronously. While pending, existing static source remains available.

### Website image replacement

- `GET /api/site-media` returns `{overrides: Record<source, {imagePath, alt, updatedAt}>}` with no-store. Fetch once per page request; original sources remain the fallback. Keys are normalized public asset paths, gallery image IDs, individual team portrait keys or published blog image URLs.
- `GET /api/site-media/image/:hash` serves the immutable WebP from configured media object storage. Only SHA-256 hex keys are accepted.
- `GET /api/admin/site-media` (Content Editor or higher) returns `{slots: SiteImageSlot[]}` containing source, preview, title, group, uses and optional replacement/inherited fields. Inventory includes packaged public photos, team portraits, podcast thumbnails, active galleries and published blog images.
- `PUT /api/admin/site-media` (Content Editor or higher): `{source, dataUrl, alt: string|null}`. Only registered sources and valid WebP (up to 3 MiB) are accepted. Saves the content-addressed object before atomically upserting the override. Null alt preserves existing text; empty alt is permitted for decorative images.
- `DELETE /api/admin/site-media` (Content Editor or higher): `{source}`. Clears the override, preserving the original object, gallery ordering, cover selection and other metadata. Shared originals update their legacy gallery aliases unless overridden directly. Gallery image/thumbnail routes redirect to a replacement when present, and `?original=1` bypasses the redirect for fallback.
- Generate packaged image inventory with `python scripts/generate-site-media.py` when adding images. Shared contract lives in `api/src/siteMediaConfig.ts`; the generator mirrors the browser-safe module into the standalone Next app.

### Dynamic gallery sections
- Admin gallery response also contains `sections` (active and archived). POST `/api/admin/gallery/sections` with `{group,label}` creates a named section in an existing website group.
- PATCH `/api/admin/gallery/sections/:id` with `{action:"archive"}` or `{action:"restore"}` hides or restores the entire gallery, retaining all object bytes, covers, ordering and memberships. Archived galleries cannot receive new uploads; public section lists exclude them.
- Empty active galleries appear in the admin only until photos are added. All section changes are API-driven and need no website rebuild.

- Events retains the existing `events-entertainment` gallery group; the split Entertainment page uses `entertainment`, CSR uses `csr`, and Outdoor includes `outdoor-media:gantries`. These are administered via the same section API. Existing archive state and photo placements are preserved.
