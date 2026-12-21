import { env } from '../../config/env.js';
import { localStorage } from './local.js';
import { s3Storage } from './s3.js';

/**
 * Depolama soyutlaması. STORAGE_PROVIDER=local|s3
 * Arayüz: put(key, buffer, contentType) -> url, remove(key)
 */
export const storage = env.STORAGE_PROVIDER === 's3' ? s3Storage : localStorage;

const KEY_RE = /^images\/\d{4}\/\d{2}\/(?:[a-z0-9]+(?:-[a-z0-9]+)*-)?[a-f0-9]{6,32}(-thumb)?\.webp$/;
export const isValidKey = (key) => typeof key === 'string' && KEY_RE.test(key);
