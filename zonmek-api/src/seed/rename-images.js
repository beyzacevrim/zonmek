/**
 * Eski rastgele adlı görselleri (ör. 8d4d...e48bea.webp) kullanıldıkları yerin adıyla
 * yeniden adlandırır (ör. kasarli-pogaca-3f9a1c.webp) ve veritabanındaki bağlantıları günceller.
 * Yalnızca yerel depolamada çalışır. Tekrar çalıştırmak güvenlidir: zaten adlandırılmış görseller atlanır.
 *
 *   npm run rename-images               # değişiklikleri uygular
 *   npm run rename-images -- --dry-run  # yalnızca ne yapılacağını listeler
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { imageId } from '../services/image.js';

const DRY = process.argv.includes('--dry-run');
const OLD_KEY = /^(images\/\d{4}\/\d{2})\/[a-f0-9]{32}\.webp$/;
const root = path.resolve(env.UPLOAD_DIR);

if (env.STORAGE_PROVIDER === 's3') {
  console.error('Bu betik yalnızca yerel depolama (STORAGE_PROVIDER=local) için çalışır.');
  process.exit(1);
}

await mongoose.connect(env.MONGO_URI);
const db = mongoose.connection.db;
const renamed = new Map(); // eski key -> yeni görsel alanları (aynı dosya birden çok yerde kullanılıyorsa)
let count = 0;

async function rename(img, name) {
  if (!img?.key || !OLD_KEY.test(img.key)) return null;
  if (renamed.has(img.key)) return { ...img, ...renamed.get(img.key) };
  const dir = img.key.match(OLD_KEY)[1];
  const id = imageId(name);
  const next = { key: `${dir}/${id}.webp`, thumbKey: `${dir}/${id}-thumb.webp` };
  next.url = img.url.replace(img.key, next.key);
  next.thumbUrl = img.thumbUrl?.replace(img.thumbKey, next.thumbKey);
  console.log(`${path.basename(img.key)}  ->  ${path.basename(next.key)}`);
  if (!DRY) {
    await fs.rename(path.join(root, img.key), path.join(root, next.key));
    if (img.thumbKey) await fs.rename(path.join(root, img.thumbKey), path.join(root, next.thumbKey)).catch(() => {});
  }
  renamed.set(img.key, next);
  count++;
  return { ...img, ...next };
}

const label = (doc) => {
  const name = doc.name?.tr || doc.title?.tr || '';
  // Addaki bilgiyi gramajda tekrar etme ("Tortilla Lavaş 30 cm" + "30 cm · 90 g")
  const weight = (doc.weight || '').split('·').map((w) => w.trim()).filter((w) => w && !name.includes(w));
  return [name, ...weight].filter(Boolean).join(' ');
};
const PREFIX = { products: '', slides: 'slider ', sectors: 'hizmet ' };

// Ürünler, slider, hizmet noktaları
for (const [coll, field] of [['products', 'images'], ['slides', 'image'], ['sectors', 'image']]) {
  for (const doc of await db.collection(coll).find({}).toArray()) {
    const base = PREFIX[coll] + (label(doc) || coll);
    let changed = false;
    let value = doc[field];
    if (Array.isArray(value)) {
      value = await Promise.all(value.map(async (img, i) => {
        const r = await rename(img, i ? `${base} ${i + 1}` : base);
        if (r) changed = true;
        return r || img;
      }));
    } else {
      const r = await rename(value, base);
      if (r) { value = r; changed = true; }
    }
    if (changed && !DRY) await db.collection(coll).updateOne({ _id: doc._id }, { $set: { [field]: value } });
  }
}

// Site içerikleri
for (const doc of await db.collection('settings').find({}).toArray()) {
  const set = {};
  for (const [p, name] of [['home.qualityImage', 'anasayfa-kalite'], ['about.image', 'kurumsal'], ['quality.image', 'uretim-kalite']]) {
    const [a, b] = p.split('.');
    const r = await rename(doc[a]?.[b], name);
    if (r) set[p] = r;
  }
  for (const [i, v] of (doc.values || []).entries()) {
    const r = await rename(v.image, `deger ${v.title?.tr || i + 1}`);
    if (r) set[`values.${i}.image`] = r;
  }
  if (Object.keys(set).length && !DRY) await db.collection('settings').updateOne({ _id: doc._id }, { $set: set });
}

console.log(`\n${count} görsel ${DRY ? 'yeniden adlandırılacak (deneme)' : 'yeniden adlandırıldı'}.`);

// Hiçbir yerde kullanılmayan eski dosyaları bildir (silinmez)
const orphans = [];
for (const y of await fs.readdir(path.join(root, 'images')).catch(() => [])) {
  for (const m of await fs.readdir(path.join(root, 'images', y)).catch(() => [])) {
    for (const f of await fs.readdir(path.join(root, 'images', y, m))) {
      if (/^[a-f0-9]{32}\.webp$/.test(f) && !renamed.has(`images/${y}/${m}/${f}`)) orphans.push(`images/${y}/${m}/${f}`);
    }
  }
}
if (orphans.length) console.log(`Hiçbir yerde kullanılmayan ${orphans.length} eski dosya var (dokunulmadı).`);

await mongoose.disconnect();
