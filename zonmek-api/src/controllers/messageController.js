import mongoose from 'mongoose';
import { Message } from '../models/Message.js';
import { getSettings } from '../models/Settings.js';
import { sendLeadNotification } from '../services/mail.js';
import { notFound } from '../utils/AppError.js';
import { escapeRegex } from '../utils/escapeRegex.js';
import { logger } from '../config/logger.js';

export async function submit(req, res) {
  const { website, kvkk, ...data } = req.body; // eslint-disable-line no-unused-vars
  // Bot tuzağı doluysa başarılı gibi dön, kaydetme.
  if (website) {
    logger.warn(`Spam form engellendi ip=${req.ip}`);
    return res.status(201).json({ ok: true });
  }
  const msg = await Message.create({ ...data, kvkkAcceptedAt: new Date() });
  const settings = await getSettings();
  const sent = await sendLeadNotification(msg, settings.notifyEmail);
  if (sent) await Message.updateOne({ _id: msg._id }, { mailSent: true });
  res.status(201).json({ ok: true });
}

export async function list(req, res) {
  const { page, limit, q, type, status } = req.validQuery;
  const filter = {};
  if (type) filter.type = type;
  if (status) filter.status = status;
  if (q) {
    const rx = mongoose.trusted({ $regex: escapeRegex(q), $options: 'i' });
    filter.$or = [{ name: rx }, { company: rx }, { email: rx }, { message: rx }];
  }
  const [items, total] = await Promise.all([
    Message.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Message.countDocuments(filter),
  ]);
  res.json({ items, total, page, limit });
}

export async function get(req, res) {
  const msg = await Message.findById(req.validParams.id);
  if (!msg) throw notFound();
  if (msg.status === 'new') {
    msg.status = 'read';
    await msg.save();
  }
  res.json(msg);
}

export async function update(req, res) {
  const msg = await Message.findByIdAndUpdate(req.validParams.id, { $set: req.body }, { new: true, runValidators: true });
  if (!msg) throw notFound();
  res.json(msg);
}

export async function remove(req, res) {
  const msg = await Message.findByIdAndDelete(req.validParams.id);
  if (!msg) throw notFound();
  res.status(204).end();
}
