import { User } from '../models/User.js';
import { SESSION_COOKIE, sessionCookieOptions, signSession } from '../middleware/auth.js';
import { AppError, badRequest, unauthorized } from '../utils/AppError.js';
import { logger } from '../config/logger.js';
import bcrypt from 'bcryptjs';

// Kullanıcı yoksa bile aynı süreyi harcamak için (kullanıcı adı tahmini / timing saldırısı)
const DUMMY_HASH = bcrypt.hashSync('zonmek-dummy-password', 12);

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+passwordHash +failedLogins +lockUntil +tokenVersion');
  if (!user) {
    await bcrypt.compare(password, DUMMY_HASH);
    throw unauthorized('E-posta veya şifre hatalı');
  }
  if (user.isLocked()) throw new AppError(423, 'Hesap geçici olarak kilitlendi. 15 dakika sonra tekrar deneyin.');
  const ok = await user.checkPassword(password);
  if (!ok || !user.active) {
    await user.registerFailure();
    logger.warn(`Başarısız giriş denemesi: ${email} ip=${req.ip}`);
    throw unauthorized('E-posta veya şifre hatalı');
  }
  await user.registerSuccess();
  res.cookie(SESSION_COOKIE, signSession(user), sessionCookieOptions());
  logger.info(`Giriş: ${email} ip=${req.ip}`);
  res.json({ user: user.toPublic() });
}

export function logout(req, res) {
  const { maxAge, ...opts } = sessionCookieOptions(); // eslint-disable-line no-unused-vars
  res.clearCookie(SESSION_COOKIE, opts);
  res.status(204).end();
}

export function me(req, res) {
  res.json({ user: req.user.toPublic() });
}

export async function changePassword(req, res) {
  const user = await User.findById(req.user._id).select('+passwordHash +tokenVersion');
  if (!(await user.checkPassword(req.body.currentPassword))) throw badRequest('Mevcut şifre hatalı');
  await user.setPassword(req.body.newPassword);
  user.tokenVersion = (user.tokenVersion || 0) + 1; // diğer tüm oturumları kapat
  await user.save();
  res.cookie(SESSION_COOKIE, signSession(user), sessionCookieOptions());
  res.json({ ok: true });
}
