import mongoose from 'mongoose';
import { I18n, ImageSchema } from './i18n.js';

const productSchema = new mongoose.Schema(
  {
    name: { type: I18n(120), required: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 140 },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
    shortDescription: { type: I18n(300), default: () => ({}) },
    description: { type: I18n(4000), default: () => ({}) },
    images: { type: [ImageSchema], default: [] },
    weight: { type: String, trim: true, maxlength: 60, default: '' },
    ingredients: { type: I18n(1000), default: () => ({}) },
    allergens: { type: I18n(500), default: () => ({}) },
    shelfLife: { type: I18n(120), default: () => ({}) },
    packaging: { type: I18n(200), default: () => ({}) },
    tags: { type: [I18n(40)], default: [] },
    featured: { type: Boolean, default: false, index: true },
    active: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Product = mongoose.model('Product', productSchema);
