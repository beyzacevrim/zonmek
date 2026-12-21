import mongoose from 'mongoose';
import { I18n } from './i18n.js';

const categorySchema = new mongoose.Schema(
  {
    name: { type: I18n(80), required: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 100 },
    description: { type: I18n(500), default: () => ({}) },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Category = mongoose.model('Category', categorySchema);
