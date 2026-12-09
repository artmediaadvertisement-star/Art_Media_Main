import { Router } from 'express';
import { pool } from '../db.js';
import { requireAuth, allowRoles } from '../middleware/auth.js';

const router = Router();

const ALLOWED_ROLES = [
  'Super Admin',
  'Content Editor',
  'HR Manager',
  'Sales Lead',
] as const;

router.use(requireAuth, allowRoles());

router.get('/', async (_req, res) => {
  try {
    const { rows } = await pool.query<{
      id: number;
      name: string;
      email: string;
      role: string;
      status: string;
      avatar_url: string | null;
      last_active_at: string | null;
      created_at: string;
    }>(
      `SELECT id, name, email, role, status, avatar_url, last_active_at, created_at
       FROM admin_users
       ORDER BY CASE WHEN status = 'Pending' THEN 0 ELSE 1 END, created_at DESC`
    );

    res.json({
      members: rows.map((r) => ({
        id: String(r.id),
        name: r.name,
        email: r.email,
        role: r.role,
        status: r.status,
        avatarUrl: r.avatar_url,
        lastActiveAt: r.last_active_at,
        createdAt: r.created_at,
      })),
    });
  } catch (err) {
    console.error('List team error:', err);
    res.status(500).json({ error: 'Failed to load team members.' });
  }
});

router.patch('/:id/approve', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid member ID.' });
      return;
    }

    const requestedRole = req.body?.role;
    const roleClause =
      requestedRole && ALLOWED_ROLES.includes(requestedRole)
        ? requestedRole
        : null;

    const { rows } = await pool.query(
      `UPDATE admin_users
       SET status = 'Active',
           role = COALESCE($2, role)
       WHERE id = $1
       RETURNING id, name, email, role, status, avatar_url, last_active_at, created_at`,
      [id, roleClause]
    );

    if (rows.length === 0) {
      res.status(404).json({ error: 'Team member not found.' });
      return;
    }

    const r = rows[0];
    res.json({
      member: {
        id: String(r.id),
        name: r.name,
        email: r.email,
        role: r.role,
        status: r.status,
        avatarUrl: r.avatar_url,
        lastActiveAt: r.last_active_at,
        createdAt: r.created_at,
      },
    });
  } catch (err) {
    console.error('Approve member error:', err);
    res.status(500).json({ error: 'Failed to approve member.' });
  }
});

router.patch('/:id/role', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const role = String(req.body?.role ?? '');
    if (!Number.isInteger(id) || !ALLOWED_ROLES.includes(role as (typeof ALLOWED_ROLES)[number])) {
      res.status(400).json({ error: 'Invalid member ID or role.' });
      return;
    }

    const { rows } = await pool.query(
      `UPDATE admin_users
       SET role = $2
       WHERE id = $1
       RETURNING id, name, email, role, status, avatar_url, last_active_at, created_at`,
      [id, role]
    );

    if (rows.length === 0) {
      res.status(404).json({ error: 'Team member not found.' });
      return;
    }

    const r = rows[0];
    res.json({
      member: {
        id: String(r.id),
        name: r.name,
        email: r.email,
        role: r.role,
        status: r.status,
        avatarUrl: r.avatar_url,
        lastActiveAt: r.last_active_at,
        createdAt: r.created_at,
      },
    });
  } catch (err) {
    console.error('Update role error:', err);
    res.status(500).json({ error: 'Failed to update role.' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid member ID.' });
      return;
    }

    if (req.adminUser?.id === id) {
      res.status(400).json({ error: 'You cannot remove your own active account.' });
      return;
    }

    const result = await pool.query('DELETE FROM admin_users WHERE id = $1', [id]);
    if ((result.rowCount ?? 0) === 0) {
      res.status(404).json({ error: 'Team member not found.' });
      return;
    }

    res.json({ ok: true });
  } catch (err) {
    console.error('Delete member error:', err);
    res.status(500).json({ error: 'Failed to remove team member.' });
  }
});

export default router;
