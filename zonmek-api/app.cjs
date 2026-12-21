// cPanel "Setup Node.js App" (Phusion Passenger) giriş dosyası.
// Passenger başlangıç dosyasını require() ile yüklediği için CommonJS; asıl uygulama ESM.
// Ayarlar uygulama klasöründeki .env dosyasından okunur (cPanel'de girilen değişkenler önceliklidir).
const path = require('node:path');

try {
  process.loadEnvFile(path.join(__dirname, '.env'));
} catch (e) {
  if (e.code !== 'ENOENT') throw e;
}
process.chdir(__dirname);

import('./src/server.js').catch((e) => {
  console.error(e);
  process.exit(1);
});
