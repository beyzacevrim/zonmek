import { Router } from 'express';
import * as c from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { loginLimiter } from '../middleware/rateLimit.js';
import { auth } from '../validators/schemas.js';

const r = Router();
r.post('/login', loginLimiter, validate(auth.login), c.login);
r.post('/logout', c.logout);
r.get('/me', requireAuth, c.me);
r.post('/password', requireAuth, loginLimiter, validate(auth.changePassword), c.changePassword);
export default r;
