# Art Media Ads (P) Limited — API Contract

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
Validates image upload payloads and returns `{ url, fileName, storage }`.
