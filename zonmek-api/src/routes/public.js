import { Router } from 'express';
import Joi from 'joi';
import * as pub from '../controllers/publicController.js';
import * as msg from '../controllers/messageController.js';
import { validate } from '../middleware/validate.js';
import { formLimiter } from '../middleware/rateLimit.js';
import { issueCsrf } from '../middleware/csrf.js';
import { products, messages } from '../validators/schemas.js';
import { slug } from '../validators/common.js';

const r = Router();
r.get('/csrf', issueCsrf);
r.get('/site', pub.site);
r.get('/slides', pub.slides);
r.get('/products', validate(products.publicList, 'query'), pub.products);
r.get('/products/:slug', validate(Joi.object({ slug: slug.required() }), 'params'), pub.product);
r.post('/messages', formLimiter, validate(messages.create), msg.submit);
r.get('/health', (req, res) => res.json({ ok: true }));
export default r;
