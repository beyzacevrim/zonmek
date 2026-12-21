import mongoose from 'mongoose';
import multer from 'multer';
import { logger } from '../config/logger.js';
import { env } from '../config/env.js';

export function notFoundHandler(req, res) {
  res.status(404).json({ error: 'Kaynak bulunamadı' });
}

export function errorHandler(err, req, res, next) {
  if (err.expose && err.status) {
    return res.status(err.status).json({ error: err.message, details: err.details });
  }
  if (err instanceof multer.MulterError) {
    const msg = err.code === 'LIMIT_FILE_SIZE' ? `Dosya çok büyük (en fazla ${env.UPLOAD_MAX_MB} MB)` : 'Dosya yüklenemedi';
    return res.status(400).json({ error: msg });
  }
  if (err instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({ error: 'Doğrulama hatası', details: Object.keys(err.errors) });
  }
  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({ error: 'Geçersiz kimlik' });
  }
  if (err?.code === 11000) {
    return res.status(409).json({ error: 'Bu kayıt zaten mevcut (benzersiz alan çakışması)', details: Object.keys(err.keyPattern || {}) });
  }
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'İstek çok büyük' });
  }
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Geçersiz JSON' });
  }
  logger.error(err?.stack || String(err), { path: req.path, method: req.method });
  // İç hata ayrıntıları istemciye sızdırılmaz.
  res.status(500).json({ error: 'Beklenmeyen bir hata oluştu' });
}
