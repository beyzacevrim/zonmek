import mongoose from 'mongoose';

/** Çift dilli metin alanı: { tr, en }. Türkçe ana dildir. */
export const I18n = (max = 5000) =>
  new mongoose.Schema(
    {
      tr: { type: String, trim: true, maxlength: max, default: '' },
      en: { type: String, trim: true, maxlength: max, default: '' },
    },
    { _id: false }
  );

/** Yüklenen görsel bilgisi */
export const ImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    thumbUrl: { type: String },
    key: { type: String },
    thumbKey: { type: String },
    width: Number,
    height: Number,
    alt: { type: I18n(200), default: () => ({}) },
  },
  { _id: false }
);
