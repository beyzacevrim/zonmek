import { rateLimit } from 'express-rate-limit';
import { env } from '../config/env.js';

const base = {
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  skip: () => env.isTest,
  message: { error: 'Çok fazla istek. Lütfen biraz sonra tekrar deneyin.' },
};

export const apiLimiter = rateLimit({ ...base, windowMs: 15 * 60 * 1000, limit: 600 });
export const loginLimiter = rateLimit({
  ...base,
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  message: { error: 'Çok fazla giriş denemesi. 15 dakika sonra tekrar deneyin.' },
});
export const formLimiter = rateLimit({
  ...base,
  windowMs: 60 * 60 * 1000,
  limit: 8,
  message: { error: 'Çok fazla form gönderimi. Lütfen daha sonra tekrar deneyin.' },
});
export const uploadLimiter = rateLimit({ ...base, windowMs: 15 * 60 * 1000, limit: 120 });
