import crypto from 'node:crypto';
import { env } from '../config/env.js';
import { forbidden } from '../utils/AppError.js';

/**
 * Double-submit CSRF koruması. Oturum çerezi zaten SameSite=Strict;
 * bu ek katman durum değiştiren tüm isteklerde X-CSRF-Token başlığı ister.
 */
export const CSRF_COOKIE = 'zonmek_csrf';
const SAFE = new Set(['GET', 'HEAD', 'OPTIONS']);

export function issueCsrf(req, res) {
  let token = req.cookies?.[CSRF_COOKIE];
  if (!token || !/^[a-f0-9]{64}$/.test(token)) {
    token = crypto.randomBytes(32).toString('hex');
    res.cookie(CSRF_COOKIE, token, {
      httpOnly: false,
      secure: env.isProd,
      sameSite: 'strict',
      path: '/',
      maxAge: 12 * 60 * 60 * 1000,
    });
  }
  res.json({ csrfToken: token });
}

export function csrfProtection(req, res, next) {
  if (SAFE.has(req.method)) return next();
  const cookie = req.cookies?.[CSRF_COOKIE];
  const header = req.get('x-csrf-token');
  if (!cookie || !header || cookie.length !== header.length) return next(forbidden('Güvenlik doğrulaması başarısız. Sayfayı yenileyin.'));
  const ok = crypto.timingSafeEqual(Buffer.from(cookie), Buffer.from(header));
  if (!ok) return next(forbidden('Güvenlik doğrulaması başarısız. Sayfayı yenileyin.'));
  next();
}
