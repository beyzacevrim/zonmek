import { Product, Category, Slide, Sector, Message, User, getSettings } from '../models/index.js';
import { saveImage, deleteRemovedImages } from '../services/image.js';
import { badRequest } from '../utils/AppError.js';

export async function dashboard(req, res) {
  const [products, categories, slides, sectors, newMessages, totalMessages, users, latest] = await Promise.all([
    Product.countDocuments(),
    Category.countDocuments(),
    Slide.countDocuments({ active: true }),
    Sector.countDocuments({ active: true }),
    Message.countDocuments({ status: 'new' }),
    Message.countDocuments(),
    User.countDocuments(),
    Message.find().sort({ createdAt: -1 }).limit(6).select('type name company status createdAt').lean(),
  ]);
  res.json({ counts: { products, categories, slides, sectors, newMessages, totalMessages, users }, latest });
}

export async function upload(req, res) {
  if (!req.file) throw badRequest('Dosya seçilmedi');
  // multer dosya adını latin1 olarak çözer; Türkçe karakterler için utf8'e çevrilir.
  const original = Buffer.from(req.file.originalname || '', 'latin1').toString('utf8');
  const img = await saveImage(req.file.buffer, { name: original.replace(/\.[a-z0-9]+$/i, '') });
  res.status(201).json(img);
}

const settingsImages = (s) =>
  [s.home?.qualityImage, s.about?.image, s.quality?.image, ...(s.values || []).map((v) => v?.image)].filter(Boolean);

export async function getSettingsAdmin(req, res) {
  res.json(await getSettings());
}

export async function updateSettings(req, res) {
  const doc = await getSettings();
  const old = settingsImages(doc.toObject());
  // Alt nesneleri parça parça birleştir: gönderilmeyen bölümler korunur.
  for (const [section, value] of Object.entries(req.body)) {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      for (const [k, v] of Object.entries(value)) doc.set(`${section}.${k}`, v);
    } else {
      doc.set(section, value);
    }
  }
  await doc.save();
  await deleteRemovedImages(old, settingsImages(doc.toObject()));
  res.json(doc);
}
