import mongoose from 'mongoose';
import { I18n, ImageSchema } from './i18n.js';

const IconText = new mongoose.Schema(
  {
    icon: { type: String, trim: true, maxlength: 40, default: 'Sparkles' },
    title: { type: I18n(100), default: () => ({}) },
    text: { type: I18n(500), default: () => ({}) },
  },
  { _id: false }
);

/** Değer kartı: ikon + metin + isteğe bağlı görsel */
const ValueItem = new mongoose.Schema(
  {
    icon: { type: String, trim: true, maxlength: 40, default: 'Sparkles' },
    title: { type: I18n(100), default: () => ({}) },
    text: { type: I18n(500), default: () => ({}) },
    image: { type: ImageSchema },
  },
  { _id: false }
);

const Stat = new mongoose.Schema(
  {
    value: { type: Number, default: 0 },
    prefix: { type: String, maxlength: 6, default: '' },
    suffix: { type: String, maxlength: 10, default: '' },
    label: { type: I18n(80), default: () => ({}) },
  },
  { _id: false }
);

const Milestone = new mongoose.Schema(
  {
    phase: { type: I18n(40), default: () => ({}) },
    title: { type: I18n(100), default: () => ({}) },
    text: { type: I18n(400), default: () => ({}) },
    status: { type: String, enum: ['done', 'active', 'next'], default: 'next' },
  },
  { _id: false }
);

/** Site genelindeki düzenlenebilir içerikler. Tek doküman (key: 'site'). */
const settingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'site', unique: true },
    contact: {
      phone: { type: String, maxlength: 30, default: '' },
      phone2: { type: String, maxlength: 30, default: '' },
      whatsapp: { type: String, maxlength: 30, default: '' },
      email: { type: String, maxlength: 254, default: '' },
      address: { type: I18n(300), default: () => ({}) },
      workingHours: { type: I18n(200), default: () => ({}) },
      mapEmbedUrl: { type: String, maxlength: 1500, default: '' },
    },
    social: {
      instagram: { type: String, maxlength: 300, default: '' },
      facebook: { type: String, maxlength: 300, default: '' },
      linkedin: { type: String, maxlength: 300, default: '' },
      x: { type: String, maxlength: 300, default: '' },
      youtube: { type: String, maxlength: 300, default: '' },
    },
    home: {
      introEyebrow: { type: I18n(80), default: () => ({}) },
      introTitle: { type: I18n(160), default: () => ({}) },
      introText: { type: I18n(1500), default: () => ({}) },
      productsTitle: { type: I18n(160), default: () => ({}) },
      productsText: { type: I18n(600), default: () => ({}) },
      qualityTitle: { type: I18n(160), default: () => ({}) },
      qualityText: { type: I18n(1000), default: () => ({}) },
      qualityImage: { type: ImageSchema },
      sectorsTitle: { type: I18n(160), default: () => ({}) },
      sectorsText: { type: I18n(600), default: () => ({}) },
      ctaTitle: { type: I18n(160), default: () => ({}) },
      ctaText: { type: I18n(600), default: () => ({}) },
    },
    about: {
      title: { type: I18n(160), default: () => ({}) },
      lead: { type: I18n(600), default: () => ({}) },
      story: { type: I18n(4000), default: () => ({}) },
      vision: { type: I18n(1000), default: () => ({}) },
      mission: { type: I18n(1000), default: () => ({}) },
      image: { type: ImageSchema },
    },
    quality: {
      title: { type: I18n(160), default: () => ({}) },
      lead: { type: I18n(1000), default: () => ({}) },
      steps: { type: [IconText], default: [] },
      standards: { type: [I18n(160)], default: [] },
      image: { type: ImageSchema },
    },
    values: { type: [ValueItem], default: [] },
    stats: { type: [Stat], default: [] },
    milestones: { type: [Milestone], default: [] },
    legal: {
      kvkk: { type: I18n(20000), default: () => ({}) },
      cookies: { type: I18n(20000), default: () => ({}) },
    },
    seo: {
      title: { type: I18n(120), default: () => ({}) },
      description: { type: I18n(300), default: () => ({}) },
    },
    notifyEmail: { type: String, maxlength: 254, default: '' },
  },
  { timestamps: true, minimize: false }
);

export const Settings = mongoose.model('Settings', settingsSchema);

export async function getSettings() {
  let doc = await Settings.findOne({ key: 'site' });
  if (!doc) doc = await Settings.create({ key: 'site' });
  return doc;
}
