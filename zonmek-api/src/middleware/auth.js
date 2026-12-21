import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { unauthorized, forbidden } from '../utils/AppError.js';

export const SESSION_COOKIE = 'zonmek_session';

export const sessionCookieOptions = () => ({
  httpOnly: true,
  secure: env.isProd,
  sameSite: 'strict',
  path: '/api',
  maxAge: 8 * 60 * 60 * 1000,
});

export function signSession(user) {
  return jwt.sign({ sub: String(user._id), v: user.tokenVersion || 0 }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
    algorithm: 'HS256',
    issuer: 'zonmek-api',
    audience: 'zonmek-admin',
  });
}

export async function requireAuth(req, res, next) {
  const token = req.cookies?.[SESSION_COOKIE];
  if (!token) return next(unauthorized());
  let payload;
  try {
    payload = jwt.verify(token, env.JWT_SECRET, {
      algorithms: ['HS256'],
      issuer: 'zonmek-api',
      audience: 'zonmek-admin',
    });
  } catch {
    return next(unauthorized('Oturum süresi doldu, lütfen tekrar giriş yapın'));
  }
  const user = await User.findById(payload.sub).select('+tokenVersion');
  if (!user || !user.active || (user.tokenVersion || 0) !== payload.v) {
    return next(unauthorized('Oturum geçersiz'));
  }
  req.user = user;
  next();
}

export const requireRole =
  (...roles) =>
  (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) return next(forbidden());
    next();
  };
