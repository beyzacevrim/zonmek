import mongoose from 'mongoose';
import { env } from './env.js';
import { logger } from './logger.js';

// Sorgu filtrelerinde `$` operatörlerini kullanıcı girdisinden kabul etme.
// Kodun kendi kasıtlı operatörleri mongoose.trusted({...}) ile işaretlenir.
mongoose.set('sanitizeFilter', true);
mongoose.set('strictQuery', true);

export async function connectDB(uri = env.MONGO_URI) {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  logger.info('MongoDB bağlantısı kuruldu');
}

export async function disconnectDB() {
  await mongoose.disconnect();
}
