import mongoose from 'mongoose';
import { I18n, ImageSchema } from './i18n.js';

/** Hizmet noktaları: kurumsal firmalar, catering, marketler, okul/yurt, kamu kurumları... */
const sectorSchema = new mongoose.Schema(
  {
    title: { type: I18n(100), required: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 120 },
    summary: { type: I18n(300), default: () => ({}) },
    description: { type: I18n(2000), default: () => ({}) },
    bullets: { type: [I18n(160)], default: [] },
    icon: { type: String, trim: true, maxlength: 40, default: 'Building2' },
    image: { type: ImageSchema },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Sector = mongoose.model('Sector', sectorSchema);
