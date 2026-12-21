import mongoose from 'mongoose';
import { User } from '../models/User.js';
import { badRequest, notFound } from '../utils/AppError.js';

export async function list(req, res) {
  const users = await User.find().sort({ createdAt: 1 });
  res.json({ items: users.map((u) => u.toPublic()) });
}

export async function create(req, res) {
  const { password, ...rest } = req.body;
  const user = new User(rest);
  await user.setPassword(password);
  await user.save();
  res.status(201).json(user.toPublic());
}

async function assertNotLastAdmin(user, change) {
  const losingAdmin = user.role === 'admin' && (change.role === 'editor' || change.active === false || change.delete);
  if (!losingAdmin) return;
  const admins = await User.countDocuments({ role: 'admin', active: true, _id: mongoose.trusted({ $ne: user._id }) });
  if (admins === 0) throw badRequest('Sistemde en az bir aktif yönetici kalmalı');
}

export async function update(req, res) {
  const user = await User.findById(req.validParams.id).select('+tokenVersion');
  if (!user) throw notFound();
  await assertNotLastAdmin(user, req.body);
  const { password, ...rest } = req.body;
  user.set(rest);
  if (password) await user.setPassword(password);
  if (password || rest.active === false || rest.role) user.tokenVersion = (user.tokenVersion || 0) + 1;
  await user.save();
  res.json(user.toPublic());
}

export async function remove(req, res) {
  const user = await User.findById(req.validParams.id);
  if (!user) throw notFound();
  if (String(user._id) === String(req.user._id)) throw badRequest('Kendi hesabınızı silemezsiniz');
  await assertNotLastAdmin(user, { delete: true });
  await user.deleteOne();
  res.status(204).end();
}
