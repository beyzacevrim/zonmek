import Joi from 'joi';
import { i18n, i18nRequired, image, safeLink, httpsUrl, slug, iconName, objectId, listQuery } from './common.js';

const password = Joi.string()
  .min(10)
  .max(128)
  .pattern(/[a-z]/, 'küçük harf')
  .pattern(/[A-Z]/, 'büyük harf')
  .pattern(/[0-9]/, 'rakam')
  .messages({ 'string.pattern.name': 'Şifre en az bir {#name} içermeli', 'string.min': 'Şifre en az 10 karakter olmalı' });

export const auth = {
  login: Joi.object({
    email: Joi.string().trim().lowercase().email({ tlds: { allow: false } }).max(254).required(),
    password: Joi.string().max(128).required(),
  }),
  changePassword: Joi.object({
    currentPassword: Joi.string().max(128).required(),
    newPassword: password.required(),
  }),
};

export const users = {
  create: Joi.object({
    name: Joi.string().trim().min(2).max(80).required(),
    email: Joi.string().trim().lowercase().email({ tlds: { allow: false } }).max(254).required(),
    password: password.required(),
    role: Joi.string().valid('admin', 'editor').default('editor'),
  }),
  update: Joi.object({
    name: Joi.string().trim().min(2).max(80),
    role: Joi.string().valid('admin', 'editor'),
    active: Joi.boolean(),
    password: password,
  }).min(1),
};

export const categories = {
  upsert: Joi.object({
    name: i18nRequired(80),
    slug: slug.allow(''),
    description: i18n(500),
    order: Joi.number().integer().min(0).max(9999).default(0),
    active: Joi.boolean().default(true),
  }),
};

export const products = {
  upsert: Joi.object({
    name: i18nRequired(120),
    slug: slug.allow(''),
    category: objectId.required(),
    shortDescription: i18n(300),
    description: i18n(4000),
    images: Joi.array().items(image).max(12).default([]),
    weight: Joi.string().trim().max(60).allow('').default(''),
    ingredients: i18n(1000),
    allergens: i18n(500),
    shelfLife: i18n(120),
    packaging: i18n(200),
    tags: Joi.array().items(i18n(40)).max(10).default([]),
    featured: Joi.boolean().default(false),
    active: Joi.boolean().default(true),
    order: Joi.number().integer().min(0).max(9999).default(0),
  }),
  adminList: listQuery.keys({
    category: objectId.allow(''),
    active: Joi.string().valid('true', 'false', ''),
  }),
  publicList: Joi.object({
    category: slug.allow(''),
    featured: Joi.string().valid('true', 'false', ''),
  }),
};

export const slides = {
  upsert: Joi.object({
    image: image.required(),
    eyebrow: i18n(80),
    title: i18nRequired(140),
    subtitle: i18n(300),
    buttonText: i18n(40),
    buttonLink: safeLink.default(''),
    order: Joi.number().integer().min(0).max(9999).default(0),
    active: Joi.boolean().default(true),
  }),
};

export const sectors = {
  upsert: Joi.object({
    title: i18nRequired(100),
    slug: slug.allow(''),
    summary: i18n(300),
    description: i18n(2000),
    bullets: Joi.array().items(i18n(160)).max(12).default([]),
    icon: iconName.default('Building2'),
    image: image.allow(null),
    order: Joi.number().integer().min(0).max(9999).default(0),
    active: Joi.boolean().default(true),
  }),
};

const iconText = Joi.object({ icon: iconName.default('Sparkles'), title: i18n(100), text: i18n(500) });
const valueItem = iconText.keys({ image: image.allow(null) });

export const settings = {
  update: Joi.object({
    contact: Joi.object({
      phone: Joi.string().trim().max(30).allow(''),
      phone2: Joi.string().trim().max(30).allow(''),
      whatsapp: Joi.string().trim().max(30).allow(''),
      email: Joi.string().trim().email({ tlds: { allow: false } }).max(254).allow(''),
      address: i18n(300),
      workingHours: i18n(200),
      mapEmbedUrl: Joi.string()
        .trim()
        .max(1500)
        .allow('')
        .pattern(/^https:\/\/www\.google\.com\/maps(\/embed)?\?[^\s<>"']+$/)
        .messages({ 'string.pattern.base': 'Harita adresi Google Haritalar "Yerleştir" bağlantısı olmalı (https://www.google.com/maps/embed?...)' }),
    }),
    social: Joi.object({
      instagram: httpsUrl,
      facebook: httpsUrl,
      linkedin: httpsUrl,
      x: httpsUrl,
      youtube: httpsUrl,
    }),
    home: Joi.object({
      introEyebrow: i18n(80),
      introTitle: i18n(160),
      introText: i18n(1500),
      productsTitle: i18n(160),
      productsText: i18n(600),
      qualityTitle: i18n(160),
      qualityText: i18n(1000),
      qualityImage: image.allow(null),
      sectorsTitle: i18n(160),
      sectorsText: i18n(600),
      ctaTitle: i18n(160),
      ctaText: i18n(600),
    }),
    about: Joi.object({
      title: i18n(160),
      lead: i18n(600),
      story: i18n(4000),
      vision: i18n(1000),
      mission: i18n(1000),
      image: image.allow(null),
    }),
    quality: Joi.object({
      title: i18n(160),
      lead: i18n(1000),
      steps: Joi.array().items(iconText).max(12),
      standards: Joi.array().items(i18n(160)).max(20),
      image: image.allow(null),
    }),
    values: Joi.array().items(valueItem).max(12),
    stats: Joi.array()
      .items(
        Joi.object({
          value: Joi.number().min(0).max(1e9).required(),
          prefix: Joi.string().max(6).allow(''),
          suffix: Joi.string().max(10).allow(''),
          label: i18n(80),
        })
      )
      .max(8),
    milestones: Joi.array()
      .items(
        Joi.object({
          phase: i18n(40),
          title: i18n(100),
          text: i18n(400),
          status: Joi.string().valid('done', 'active', 'next').default('next'),
        })
      )
      .max(10),
    legal: Joi.object({ kvkk: i18n(20000), cookies: i18n(20000) }),
    seo: Joi.object({ title: i18n(120), description: i18n(300) }),
    notifyEmail: Joi.string().trim().email({ tlds: { allow: false } }).max(254).allow(''),
  }).min(1),
};

const phone = Joi.string()
  .trim()
  .max(30)
  .pattern(/^[0-9+()\-\s]{7,30}$/)
  .messages({ 'string.pattern.base': 'Geçerli bir telefon numarası girin' });

export const messages = {
  create: Joi.object({
    type: Joi.string().valid('contact', 'quote', 'dealer').required(),
    name: Joi.string().trim().min(2).max(100).required(),
    company: Joi.string().trim().max(150).allow('').default(''),
    email: Joi.string().trim().lowercase().email({ tlds: { allow: false } }).max(254).required(),
    phone: phone.allow('').default(''),
    city: Joi.string().trim().max(60).allow('').default(''),
    sector: Joi.string().trim().max(100).allow('').default(''),
    dailyVolume: Joi.string().trim().max(60).allow('').default(''),
    products: Joi.array().items(Joi.string().trim().max(120)).max(30).default([]),
    subject: Joi.string().trim().max(150).allow('').default(''),
    message: Joi.string().trim().min(10).max(3000).required(),
    lang: Joi.string().valid('tr', 'en').default('tr'),
    kvkk: Joi.boolean().valid(true).required().messages({ 'any.only': 'KVKK metnini onaylamanız gerekiyor' }),
    // Bot tuzağı: gerçek kullanıcılar bu alanı görmez.
    website: Joi.string().allow('').max(200).default(''),
  }).when(Joi.object({ type: Joi.valid('quote', 'dealer') }).unknown(), {
    then: Joi.object({ company: Joi.string().trim().min(2).max(150).required(), phone: phone.required() }),
  }),
  update: Joi.object({
    status: Joi.string().valid('new', 'read', 'replied', 'archived'),
    note: Joi.string().trim().max(2000).allow(''),
  }).min(1),
  list: listQuery.keys({
    type: Joi.string().valid('contact', 'quote', 'dealer', ''),
    status: Joi.string().valid('new', 'read', 'replied', 'archived', ''),
  }),
};

export const reorder = Joi.object({
  ids: Joi.array().items(objectId).min(1).max(500).required(),
});
