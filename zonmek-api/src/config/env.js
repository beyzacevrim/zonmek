import Joi from 'joi';

/**
 * Ortam değişkenleri uygulama açılırken doğrulanır.
 * Eksik veya zayıf bir ayar varsa uygulama başlamaz.
 */
const schema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  PORT: Joi.number().port().default(4000),
  MONGO_URI: Joi.string()
    .uri({ scheme: ['mongodb', 'mongodb+srv'] })
    .required(),
  JWT_SECRET: Joi.string().min(32).required(),
  JWT_EXPIRES_IN: Joi.string().default('8h'),
  // Cloudflare Tunnel -> nginx -> api: 2 hop. Gerçek istemci IP'si rate limit için önemli.
  TRUST_PROXY: Joi.alternatives(Joi.number().integer().min(0), Joi.boolean()).default(1),
  CORS_ORIGINS: Joi.string().allow('').default(''),
  PUBLIC_URL: Joi.string().uri().default('http://localhost:5173'),

  STORAGE_PROVIDER: Joi.string().valid('local', 's3').default('local'),
  UPLOAD_DIR: Joi.string().default('uploads'),
  UPLOAD_MAX_MB: Joi.number().min(1).max(25).default(8),
  S3_BUCKET: Joi.string().allow('').when('STORAGE_PROVIDER', { is: 's3', then: Joi.string().required() }),
  S3_REGION: Joi.string().allow('').when('STORAGE_PROVIDER', { is: 's3', then: Joi.string().required() }),
  S3_ENDPOINT: Joi.string().uri().allow(''),
  S3_PUBLIC_URL: Joi.string().uri().allow('').when('STORAGE_PROVIDER', { is: 's3', then: Joi.string().uri().required() }),
  S3_ACCESS_KEY_ID: Joi.string().allow(''),
  S3_SECRET_ACCESS_KEY: Joi.string().allow(''),

  SMTP_HOST: Joi.string().allow(''),
  SMTP_PORT: Joi.number().port().default(587),
  SMTP_SECURE: Joi.boolean().default(false),
  SMTP_USER: Joi.string().allow(''),
  SMTP_PASS: Joi.string().allow(''),
  MAIL_FROM: Joi.string().allow('').default(''),
  MAIL_TO: Joi.string().allow('').default(''),

  // Paylaşımlı hosting (cPanel/Passenger): nginx yok, ön yüzün derlenmiş dosyalarını API sunar.
  // Boşsa (Docker kurulumu) ön yüzü nginx sunar.
  CLIENT_DIST: Joi.string().allow('').default(''),

  // true: site geçici olarak kapalı. Her adres "hizmet dışı" sayfası (503) döner; veriler silinmez.
  // Geri açmak için false yapıp uygulamayı yeniden başlatmak yeter.
  BAKIM_MODU: Joi.boolean().truthy('evet', 'açık', 'acik', 1).falsy('hayır', 'hayir', 'kapalı', 'kapali', 0, '').default(false),

  LOG_LEVEL: Joi.string().valid('error', 'warn', 'info', 'http', 'debug').default('info'),

  SEED_ADMIN_EMAIL: Joi.string().email({ tlds: { allow: false } }).allow(''),
  SEED_ADMIN_PASSWORD: Joi.string().allow(''),
}).unknown(true);

const { value, error } = schema.validate(process.env, { abortEarly: false, convert: true });
if (error) {
  console.error('Geçersiz ortam değişkenleri:\n' + error.details.map((d) => ' - ' + d.message).join('\n'));
  process.exit(1);
}

const weakSecrets = ['changeme', 'secret', 'degistir'];
if (value.NODE_ENV === 'production' && weakSecrets.some((w) => value.JWT_SECRET.toLowerCase().includes(w))) {
  console.error('JWT_SECRET üretim ortamı için zayıf. `openssl rand -hex 48` ile üretin.');
  process.exit(1);
}

export const env = {
  ...value,
  isProd: value.NODE_ENV === 'production',
  isTest: value.NODE_ENV === 'test',
  corsOrigins: value.CORS_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean),
};
