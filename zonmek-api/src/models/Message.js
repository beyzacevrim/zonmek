import mongoose from 'mongoose';

/** Site formlarından gelen iletişim, teklif ve bayilik talepleri */
const messageSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['contact', 'quote', 'dealer'], required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    company: { type: String, trim: true, maxlength: 150, default: '' },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, trim: true, maxlength: 30, default: '' },
    city: { type: String, trim: true, maxlength: 60, default: '' },
    sector: { type: String, trim: true, maxlength: 100, default: '' },
    dailyVolume: { type: String, trim: true, maxlength: 60, default: '' },
    products: { type: [String], default: [] },
    subject: { type: String, trim: true, maxlength: 150, default: '' },
    message: { type: String, required: true, trim: true, maxlength: 3000 },
    lang: { type: String, enum: ['tr', 'en'], default: 'tr' },
    status: { type: String, enum: ['new', 'read', 'replied', 'archived'], default: 'new', index: true },
    note: { type: String, trim: true, maxlength: 2000, default: '' },
    mailSent: { type: Boolean, default: false },
    kvkkAcceptedAt: { type: Date, required: true },
  },
  { timestamps: true }
);

export const Message = mongoose.model('Message', messageSchema);
