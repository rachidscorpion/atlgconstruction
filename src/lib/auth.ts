import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import crypto from 'crypto';
import { adminOps } from './db';

const SESSION_SECRET = process.env.SESSION_SECRET || 'fallback-secret-key-change-in-production';
const SESSION_COOKIE_NAME = 'admin_session';
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

interface SessionData {
  adminId: number;
  username: string;
  expiresAt: number;
}

// Simple in-memory session store (in production, use Redis or database)
const sessions = new Map<string, SessionData>();

function generateSessionToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function createSession(username: string, password: string): Promise<boolean> {
  const admin = adminOps.findByUsername(username);
  
  if (!admin) {
    return false;
  }

  const isValid = await verifyPassword(password, admin.password_hash);
  
  if (!isValid) {
    return false;
  }

  const token = generateSessionToken();
  const sessionData: SessionData = {
    adminId: admin.id,
    username: admin.username,
    expiresAt: Date.now() + SESSION_DURATION
  };

  sessions.set(token, sessionData);
  
  const cookieStore = await cookies();
  cookieStore.set({
    name: SESSION_COOKIE_NAME,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: SESSION_DURATION / 1000,
    path: '/'
  });

  return true;
}

export async function getSession(): Promise<SessionData | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  const session = sessions.get(token);

  if (!session) {
    return null;
  }

  // Check if session expired
  if (Date.now() > session.expiresAt) {
    sessions.delete(token);
    return null;
  }

  return session;
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (token) {
    sessions.delete(token);
  }

  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function isAuthenticated(): Promise<boolean> {
  const session = await getSession();
  return session !== null;
}

// Clean up expired sessions periodically
setInterval(() => {
  const now = Date.now();
  for (const [token, session] of sessions.entries()) {
    if (now > session.expiresAt) {
      sessions.delete(token);
    }
  }
}, 60 * 60 * 1000); // Clean up every hour
