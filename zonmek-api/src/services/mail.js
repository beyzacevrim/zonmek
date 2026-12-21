import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';

let transporter = null;
if (env.SMTP_HOST) {
  transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
  });
}

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const oneLine = (s = '') => String(s).replace(/[\r\n]+/g, ' ').slice(0, 150);

const TYPE_LABEL = { contact: 'İletişim Mesajı', quote: 'Kurumsal Teklif Talebi', dealer: 'Bayilik / İş Ortaklığı Başvurusu' };

/**
 * Form talebini e-posta ile bildirir. SMTP ayarlı değilse sessizce atlar (kayıt panelde kalır).
 * @returns {Promise<boolean>} gönderildi mi
 */
export async function sendLeadNotification(msg, to) {
  const recipient = to || env.MAIL_TO;
  if (!transporter || !recipient) {
    logger.info('SMTP yapılandırılmamış; form bildirimi e-postası gönderilmedi.');
    return false;
  }
  const rows = [
    ['Tür', TYPE_LABEL[msg.type]],
    ['Ad Soyad', msg.name],
    ['Firma / Kurum', msg.company],
    ['E-posta', msg.email],
    ['Telefon', msg.phone],
    ['Şehir', msg.city],
    ['Sektör', msg.sector],
    ['Günlük ihtiyaç', msg.dailyVolume],
    ['İlgilenilen ürünler', (msg.products || []).join(', ')],
    ['Konu', msg.subject],
  ].filter(([, v]) => v);

  const html = `
  <div style="font-family:Arial,sans-serif;color:#2E2E2E;max-width:640px">
    <h2 style="color:#F57C00;margin:0 0 12px">${esc(TYPE_LABEL[msg.type])}</h2>
    <table style="border-collapse:collapse;width:100%">
      ${rows.map(([k, v]) => `<tr><td style="padding:6px 10px;background:#F8F1E6;font-weight:bold;width:180px">${esc(k)}</td><td style="padding:6px 10px">${esc(v)}</td></tr>`).join('')}
    </table>
    <p style="white-space:pre-wrap;margin-top:16px;padding:12px;border-left:4px solid #F6C453;background:#fffaf2">${esc(msg.message)}</p>
    <p style="font-size:12px;color:#888">Bu talep zonmek web sitesi üzerinden gönderildi ve yönetim panelinde kayıtlıdır.</p>
  </div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\nMesaj:\n${msg.message}`;

  try {
    await transporter.sendMail({
      from: env.MAIL_FROM || env.SMTP_USER,
      to: recipient,
      replyTo: msg.email,
      subject: oneLine(`[Zonmek] ${TYPE_LABEL[msg.type]} - ${msg.company || msg.name}`),
      text,
      html,
    });
    return true;
  } catch (e) {
    logger.error(`Bildirim e-postası gönderilemedi: ${e.message}`);
    return false;
  }
}
