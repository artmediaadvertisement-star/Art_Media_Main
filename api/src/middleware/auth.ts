import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { pool } from '../db.js';

export interface AuthenticatedAdmin {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  avatarUrl: string | null;
  salutation: string;
}

declare global {
  namespace Express {
    interface Request {
      adminUser?: AuthenticatedAdmin;
    }
  }
}

interface JwtPayload {
  sub: number;
  email: string;
}

export function getJwtSecret(): string {
  const key=process.env.JWT_SECRET;
  if(!key || key.length<32) throw new Error('Set JWT_SECRET to a private value at least 32 characters long.');
  return key;
}

function extractToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookieHeader = req.headers.cookie;
  if (cookieHeader) {
    const match = cookieHeader
      .split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith('artmedia_token='));
    if (match) {
      return decodeURIComponent(match.split('=')[1] ?? '');
    }
  }
  return null;
}

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const token = extractToken(req);
  if (!token) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret()) as unknown as JwtPayload;
    const { rows } = await pool.query<{
      id: number;
      name: string;
      email: string;
      role: string;
      status: string;
      avatar_url: string | null;
      salutation: string;
    }>(
      `SELECT id, name, email, role, status, avatar_url, salutation
       FROM admin_users
       WHERE id = $1`,
      [decoded.sub]
    );

    const user = rows[0];
    if (!user || user.status !== 'Active') {
      res.status(401).json({ error: 'Session is invalid or account is not active.' });
      return;
    }

    req.adminUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      avatarUrl: user.avatar_url,
      salutation: user.salutation,
    };
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token.' });
  }
}

export function allowRoles(...roles:string[]){
  return (req:Request,res:Response,next:NextFunction)=>{
    if(req.adminUser?.role==='Super Admin'||roles.includes(req.adminUser?.role??'')){next();return;}
    res.status(403).json({error:'This area requires a different team role.'});
  };
}
