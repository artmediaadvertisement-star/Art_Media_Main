import bcrypt from 'bcryptjs';
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import jwt from 'jsonwebtoken';
import { pool } from '../db.js';
import { getJwtSecret, requireAuth } from '../middleware/auth.js';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please try again shortly.' },
});

router.post('/signup', async (req, res) => {
  try {
    const fullName = String(req.body?.fullName ?? '').trim();
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const password = String(req.body?.password ?? '');

    if (!fullName || !email || password.length < 8) {
      res.status(400).json({
        error: 'Full name, valid email, and password (8+ characters) are required.',
      });
      return;
    }

    const existing = await pool.query(
      'SELECT id FROM admin_users WHERE email = $1',
      [email]
    );
    if (existing.rows.length > 0) {
      res.status(409).json({ error: 'An account with this email already exists.' });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      `INSERT INTO admin_users (name, email, password_hash, role, status)
       VALUES ($1, $2, $3, 'Content Editor', 'Pending')
       RETURNING id, name, email, role, status, created_at`,
      [fullName, email, passwordHash]
    );

    res.status(201).json({
      message: 'Account request submitted. Waiting for admin approval.',
      user: rows[0],
    });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Failed to create account.' });
  }
});

router.post('/login', loginLimiter, async (req, res) => {
  try {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const password = String(req.body?.password ?? '');
    const remember = Boolean(req.body?.remember);

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const { rows } = await pool.query<{
      id: number;
      name: string;
      email: string;
      password_hash: string;
      role: string;
      status: string;
      avatar_url: string | null;
      salutation: string;
    }>(
      `SELECT id, name, email, password_hash, role, status, avatar_url, salutation
       FROM admin_users
       WHERE email = $1`,
      [email]
    );

    const user = rows[0];
    if (!user) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    if (user.status === 'Pending') {
      res.status(403).json({
        error: 'Your account is waiting for admin approval.',
      });
      return;
    }

    if (user.status !== 'Active') {
      res.status(403).json({
        error: 'Your account is not active. Please contact an administrator.',
      });
      return;
    }

    await pool.query(
      'UPDATE admin_users SET last_active_at = NOW() WHERE id = $1',
      [user.id]
    );

    const token = jwt.sign(
      { sub: user.id, email: user.email },
      getJwtSecret(),
      { expiresIn: remember ? '7d' : '1d' }
    );

    res.cookie('artmedia_token', token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: (remember ? 7 : 1) * 24 * 60 * 60 * 1000,
    });

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        avatarUrl: user.avatar_url,
        salutation: user.salutation,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Failed to sign in.' });
  }
});

router.post('/logout', (_req, res) => {
  res.clearCookie('artmedia_token');
  res.json({ ok: true });
});

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.adminUser });
});

router.patch('/me', requireAuth, async (req, res) => {
  try {
    const userId = req.adminUser!.id;
    const name = String(req.body?.name ?? req.adminUser!.name).trim();
    const avatarUrl =
      req.body?.avatarUrl === null
        ? null
        : req.body?.avatarUrl !== undefined
          ? String(req.body.avatarUrl)
          : req.adminUser!.avatarUrl;
    const salutation = String(
      req.body?.salutation ?? req.adminUser!.salutation
    ).trim();

    if (!name) {
      res.status(400).json({ error: 'Display name cannot be empty.' });
      return;
    }

    const { rows } = await pool.query<{
      id: number;
      name: string;
      email: string;
      role: string;
      status: string;
      avatar_url: string | null;
      salutation: string;
    }>(
      `UPDATE admin_users
       SET name = $1, avatar_url = $2, salutation = $3, last_active_at = NOW()
       WHERE id = $4
       RETURNING id, name, email, role, status, avatar_url, salutation`,
      [name, avatarUrl, salutation, userId]
    );

    const updated = rows[0];
    res.json({
      user: {
        id: updated.id,
        name: updated.name,
        email: updated.email,
        role: updated.role,
        status: updated.status,
        avatarUrl: updated.avatar_url,
        salutation: updated.salutation,
      },
    });
  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).json({ error: 'Failed to update profile.' });
  }
});

export default router;
