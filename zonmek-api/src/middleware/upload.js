import multer from 'multer';
import { env } from '../config/env.js';
import { badRequest } from '../utils/AppError.js';

const ALLOWED = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);

/**
 * Dosya belleğe alınır; asıl doğrulama sharp ile içerik çözümlenerek yapılır
 * (MIME başlığı taklit edilebilir). SVG kabul edilmez (XSS riski).
 */
export const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: env.UPLOAD_MAX_MB * 1024 * 1024, files: 1, fields: 10 },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED.has(file.mimetype)) return cb(badRequest('Yalnızca JPG, PNG, WEBP veya AVIF yüklenebilir'));
    cb(null, true);
  },
}).single('file');
