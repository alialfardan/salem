import crypto from 'crypto';
import express, { Request, RequestHandler, Response } from 'express';

const COOKIE = 'scco_session';
const SESSION_MS = 8 * 60 * 60 * 1000;
const MIN_PASSWORD_LENGTH = 12;
const MAX_FAILURES = 5;
const FAILURE_WINDOW_MS = 15 * 60 * 1000;

/**
 * Admin authentication backed by ADMIN_USERNAME / ADMIN_PASSWORD.
 * Sessions are signed cookies, so they survive restarts and work across
 * instances. The signing key derives from the credentials: changing the
 * password signs everyone out.
 */
export function createAuth() {
  const username = (process.env.ADMIN_USERNAME || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';
  const configured = Boolean(username) && password.length >= MIN_PASSWORD_LENGTH;
  if (!configured) {
    console.warn(
      `Admin login is disabled: set ADMIN_USERNAME and an ADMIN_PASSWORD of at least ${MIN_PASSWORD_LENGTH} characters.`
    );
  }

  const key = configured
    ? crypto.scryptSync(password, `scco-session:${username}`, 32)
    : crypto.randomBytes(32);
  const mac = (value: string) => crypto.createHmac('sha256', key).update(value).digest();
  const sameText = (a: string, b: string) => crypto.timingSafeEqual(mac(a), mac(b));

  const isAuthenticated = (req: Request): boolean => {
    if (!configured) return false;
    const cookie = (req.headers.cookie || '')
      .split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith(`${COOKIE}=`));
    const [expiry, signature] = (cookie?.slice(COOKIE.length + 1) || '').split('.');
    if (!expiry || !signature) return false;
    return sameText(signature, mac(expiry).toString('base64url')) && Number(expiry) > Date.now();
  };

  const cookieOptions = (req: Request) => ({
    httpOnly: true,
    sameSite: 'strict' as const,
    secure: process.env.NODE_ENV === 'production' || req.secure,
    path: '/',
  });

  const failures = new Map<string, { count: number; resetAt: number }>();
  const recordFailure = (ip: string) => {
    const now = Date.now();
    for (const [addr, entry] of failures) {
      if (entry.resetAt <= now) failures.delete(addr);
    }
    const entry = failures.get(ip) || { count: 0, resetAt: now + FAILURE_WINDOW_MS };
    entry.count++;
    failures.set(ip, entry);
  };
  const isThrottled = (ip: string) => {
    const entry = failures.get(ip);
    return Boolean(entry && entry.resetAt > Date.now() && entry.count >= MAX_FAILURES);
  };

  const router = express.Router();

  router.post('/login', express.json({ limit: '10kb' }), (req: Request, res: Response) => {
    if (!configured) {
      return res.status(503).json({ success: false, message: 'Admin login is not configured' });
    }
    const ip = req.ip || 'unknown';
    if (isThrottled(ip)) {
      return res.status(429).json({ success: false, message: 'Too many failed attempts' });
    }
    const body = req.body || {};
    const userOk = sameText(String(body.username ?? '').trim().toLowerCase(), username);
    const passOk = sameText(String(body.password ?? ''), password);
    if (!userOk || !passOk) {
      recordFailure(ip);
      return res.status(401).json({ success: false, message: 'Invalid administrator credentials' });
    }
    failures.delete(ip);
    const expiry = String(Date.now() + SESSION_MS);
    res.cookie(COOKIE, `${expiry}.${mac(expiry).toString('base64url')}`, {
      ...cookieOptions(req),
      maxAge: SESSION_MS,
    });
    res.json({ success: true, username });
  });

  router.get('/session', (req, res) => {
    res.set('Cache-Control', 'no-store');
    res.json(isAuthenticated(req) ? { authenticated: true, username } : { authenticated: false });
  });

  router.post('/logout', (req, res) => {
    res.clearCookie(COOKIE, cookieOptions(req));
    res.json({ success: true });
  });

  // Deny by default: every API request that is not a plain read needs a session.
  const requireAdminForWrites: RequestHandler = (req, res, next) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method) || isAuthenticated(req)) return next();
    res.status(401).json({ success: false, message: 'Administrator session required' });
  };

  return { router, requireAdminForWrites };
}
