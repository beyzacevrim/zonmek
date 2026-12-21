import mongoose from 'mongoose';
import { notFound } from '../utils/AppError.js';
import { slugify } from '../utils/slug.js';
import { escapeRegex } from '../utils/escapeRegex.js';
import { deleteRemovedImages } from '../services/image.js';

/**
 * Yönetim paneli için ortak CRUD işlemleri.
 * @param {object} o
 * @param {import('mongoose').Model} o.Model
 * @param {string} [o.slugFrom] slug üretilecek çift dilli alan
 * @param {(doc:any)=>any[]} [o.images] dokümandaki görselleri döndürür (silinen görseller depodan kaldırılır)
 * @param {string|object} [o.populate]
 * @param {(doc:any)=>Promise<void>} [o.beforeDelete]
 */
export function crud({ Model, slugFrom, images = () => [], populate, beforeDelete }) {
  const ensureSlug = async (body, excludeId) => {
    if (!slugFrom) return;
    const base = body.slug || slugify(body[slugFrom]?.tr) || 'kayit';
    let candidate = base;
    for (let i = 2; await Model.exists({ slug: candidate, _id: mongoose.trusted({ $ne: excludeId }) }); i++) candidate = `${base}-${i}`;
    body.slug = candidate;
  };

  return {
    async list(req, res) {
      const { page = 1, limit = 100, q, ...rest } = req.validQuery || {};
      const filter = {};
      if (q && slugFrom) filter[`${slugFrom}.tr`] = mongoose.trusted({ $regex: escapeRegex(q), $options: 'i' });
      if (rest.category) filter.category = rest.category;
      if (rest.active === 'true' || rest.active === 'false') filter.active = rest.active === 'true';
      const [items, total] = await Promise.all([
        Model.find(filter)
          .sort({ order: 1, createdAt: -1 })
          .skip((page - 1) * limit)
          .limit(limit)
          .populate(populate || '')
          .lean(),
        Model.countDocuments(filter),
      ]);
      res.json({ items, total, page, limit });
    },
    async get(req, res) {
      const doc = await Model.findById(req.validParams.id).populate(populate || '').lean();
      if (!doc) throw notFound();
      res.json(doc);
    },
    async create(req, res) {
      await ensureSlug(req.body);
      const doc = await Model.create(req.body);
      res.status(201).json(doc);
    },
    async update(req, res) {
      const doc = await Model.findById(req.validParams.id);
      if (!doc) throw notFound();
      await ensureSlug(req.body, doc._id);
      const oldImages = images(doc.toObject());
      doc.set(req.body);
      await doc.save();
      await deleteRemovedImages(oldImages, images(doc.toObject()));
      res.json(doc);
    },
    async remove(req, res) {
      const doc = await Model.findById(req.validParams.id);
      if (!doc) throw notFound();
      if (beforeDelete) await beforeDelete(doc);
      await doc.deleteOne();
      await deleteRemovedImages(images(doc.toObject()), []);
      res.status(204).end();
    },
    async reorder(req, res) {
      const { ids } = req.body;
      await Model.bulkWrite(ids.map((id, i) => ({ updateOne: { filter: { _id: id }, update: { $set: { order: i } } } })));
      res.json({ ok: true });
    },
  };
}
