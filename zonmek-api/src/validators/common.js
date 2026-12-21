import Joi from 'joi';
import { env } from '../config/env.js';

export const objectId = Joi.string().hex().length(24);
export const idParam = Joi.object({ id: objectId.required() });

export const i18n = (max = 5000) =>
  Joi.object({
    tr: Joi.string().trim().allow('').max(max).default(''),
    en: Joi.string().trim().allow('').max(max).default(''),
  }).default({ tr: '', en: '' });

export const i18nRequired = (max = 200) =>
  Joi.object({
    tr: Joi.string().trim().min(1).max(max).required(),
    en: Joi.string().trim().allow('').max(max).default(''),
  }).required();

const imageKey = Joi.string().pattern(/^images\/\d{4}\/\d{2}\/(?:[a-z0-9]+(?:-[a-z0-9]+)*-)?[a-f0-9]{6,32}(-thumb)?\.webp$/);
const allowedImageUrl = () => {
  const prefixes = ['/uploads/images/'];
  if (env.S3_PUBLIC_URL) prefixes.push(env.S3_PUBLIC_URL.replace(/\/$/, '') + '/images/');
  return Joi.string()
    .max(500)
    .custom((v, h) => (prefixes.some((p) => v.startsWith(p)) && !v.includes('..') ? v : h.error('any.invalid')));
};

/** Yalnızca bu sunucunun yükleme uç noktasından dönen görseller kabul edilir. */
export const image = Joi.object({
  url: allowedImageUrl().required(),
  thumbUrl: allowedImageUrl(),
  key: imageKey.required(),
  thumbKey: imageKey,
  width: Joi.number().integer().min(1).max(20000),
  height: Joi.number().integer().min(1).max(20000),
  alt: i18n(200),
});

/** Site içi bağlantı (/...) veya https bağlantısı. javascript:, data: vb. engellenir. */
export const safeLink = Joi.string()
  .trim()
  .max(300)
  .allow('')
  .pattern(/^(\/(?!\/)[\w\-./?=&#%]*|https:\/\/[^\s<>"']+)$/);

export const httpsUrl = Joi.string().trim().max(300).allow('').uri({ scheme: ['https'] });

export const slug = Joi.string()
  .trim()
  .lowercase()
  .pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .max(120);

export const iconName = Joi.string().trim().pattern(/^[A-Za-z0-9]+$/).max(40);

export const listQuery = Joi.object({
  page: Joi.number().integer().min(1).max(10000).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
  q: Joi.string().trim().max(100).allow(''),
});
