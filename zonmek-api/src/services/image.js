import crypto from 'node:crypto';
import sharp from 'sharp';
import { storage, isValidKey } from './storage/index.js';
import { badRequest } from '../utils/AppError.js';
import { logger } from '../config/logger.js';
import { slugify } from '../utils/slug.js';

sharp.cache(false);

/**
 * Görseli doğrular ve yeniden kodlar: EXIF/meta veriler silinir, WEBP'ye dönüştürülür,
 * büyük + küçük (thumb) iki boyut üretilir. Çözümlenemeyen dosya reddedilir.
 * Dosya adı okunabilir olsun diye verilen addan üretilir (ör. "kasarli-pogaca-3f9a1c.webp");
 * sondaki rastgele ek çakışmayı ve tahmin edilmeyi önler.
 * @param {Buffer} buffer
 * @param {{ maxWidth?: number, name?: string }} [opts]
 */
export async function saveImage(buffer, { maxWidth = 2000, name = '' } = {}) {
  let meta;
  try {
    meta = await sharp(buffer, { limitInputPixels: 60_000_000 }).metadata();
  } catch {
    throw badRequest('Dosya geçerli bir görsel değil');
  }
  if (!['jpeg', 'png', 'webp', 'avif', 'heif'].includes(meta.format)) {
    throw badRequest('Desteklenmeyen görsel biçimi');
  }

  const now = new Date();
  const dir = `images/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}`;
  const id = imageId(name);
  const key = `${dir}/${id}.webp`;
  const thumbKey = `${dir}/${id}-thumb.webp`;

  const pipeline = sharp(buffer, { limitInputPixels: 60_000_000 }).rotate();
  const { data: main, info } = await pipeline
    .clone()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer({ resolveWithObject: true });
  const thumb = await pipeline
    .clone()
    .resize({ width: 720, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toBuffer();

  const url = await storage.put(key, main, 'image/webp');
  const thumbUrl = await storage.put(thumbKey, thumb, 'image/webp');
  return { url, thumbUrl, key, thumbKey, width: info.width, height: info.height };
}

/** "Kaşarlı Poğaça" -> "kasarli-pogaca-3f9a1c" (ad yoksa yalnızca 32 karakter rastgele ek) */
export function imageId(name = '') {
  const base = slugify(name).slice(0, 60).replace(/-+$/, '');
  return base ? `${base}-${crypto.randomBytes(3).toString('hex')}` : crypto.randomBytes(16).toString('hex');
}

export async function deleteImage(img) {
  if (!img) return;
  for (const k of [img.key, img.thumbKey]) {
    if (!isValidKey(k)) continue;
    try {
      await storage.remove(k);
    } catch (e) {
      logger.warn(`Görsel silinemedi: ${k} (${e.message})`);
    }
  }
}

/** Eski listede olup yenisinde olmayan görselleri siler. */
export async function deleteRemovedImages(oldImages = [], newImages = []) {
  const keep = new Set(newImages.filter(Boolean).map((i) => i.key));
  await Promise.all(oldImages.filter((i) => i && !keep.has(i.key)).map(deleteImage));
}
