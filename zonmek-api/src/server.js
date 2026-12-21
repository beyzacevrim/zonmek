import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { connectDB, disconnectDB } from './config/db.js';
import { createApp } from './app.js';

await connectDB();
const server = createApp().listen(env.PORT, () => logger.info(`API ${env.PORT} portunda çalışıyor (${env.NODE_ENV})`));

const shutdown = async (sig) => {
  logger.info(`${sig} alındı, kapatılıyor...`);
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10000).unref();
};
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
process.on('unhandledRejection', (e) => logger.error(`unhandledRejection: ${e?.stack || e}`));
