import mongoose from 'mongoose';
import { I18n, ImageSchema } from './i18n.js';

const slideSchema = new mongoose.Schema(
  {
    image: { type: ImageSchema, required: true },
    eyebrow: { type: I18n(80), default: () => ({}) },
    title: { type: I18n(140), required: true },
    subtitle: { type: I18n(300), default: () => ({}) },
    buttonText: { type: I18n(40), default: () => ({}) },
    buttonLink: { type: String, trim: true, maxlength: 300, default: '' },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Slide = mongoose.model('Slide', slideSchema);
