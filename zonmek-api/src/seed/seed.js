/**
 * Örnek verileri yükler.
 *   npm run seed            -> veritabanı boşsa doldurur
 *   npm run seed -- --force -> içerik koleksiyonlarını silip yeniden doldurur (kullanıcılar korunur)
 *   npm run seed -- --catalog -> yalnızca kategori ve ürünleri katalogdan yeniden yükler
 *
 * Yönetici: SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD ortam değişkenleri.
 * Şifre verilmezse güçlü rastgele bir şifre üretilir ve bir kez ekrana yazılır.
 */
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { env } from '../config/env.js';
import { connectDB, disconnectDB } from '../config/db.js';
import { User, Category, Product, Slide, Sector, Message, Settings } from '../models/index.js';
import { saveImage, deleteImage } from '../services/image.js';
import * as data from './data.js';
import { slugify } from '../utils/slug.js';

const force = process.argv.includes('--force');
const CACHE = path.resolve('.seed-cache');

async function fetchImage(id) {
  if (!/^[0-9]+-[a-f0-9]+$/.test(id)) throw new Error(`Geçersiz görsel kimliği: ${id}`);
  const file = path.join(CACHE, `${id}.jpg`);
  try {
    return await fs.readFile(file);
  } catch {
    /* önbellekte yok */
  }
  const url = `https://images.unsplash.com/photo-${id}?w=1920&q=80&fm=jpg&fit=max`;
  const res = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(30000) });
  if (!res.ok || !res.headers.get('content-type')?.startsWith('image/')) throw new Error(`İndirilemedi: ${id} (${res.status})`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > 15 * 1024 * 1024) throw new Error(`Görsel çok büyük: ${id}`);
  await fs.mkdir(CACHE, { recursive: true });
  await fs.writeFile(file, buf);
  return buf;
}

async function image(id, alt, name) {
  const img = await saveImage(await fetchImage(id), { name: name || alt?.tr });
  return { ...img, alt: alt || { tr: '', en: '' } };
}

async function ensureAdmin() {
  const email = env.SEED_ADMIN_EMAIL || 'admin@zonmek.local';
  if (await User.exists({ email })) {
    console.log(`Yönetici zaten var: ${email}`);
    return;
  }
  const password = env.SEED_ADMIN_PASSWORD || crypto.randomBytes(12).toString('base64url') + 'A1a';
  if (password.length < 10) throw new Error('SEED_ADMIN_PASSWORD en az 10 karakter olmalı');
  const u = new User({ name: 'Site Yöneticisi', email, role: 'admin' });
  await u.setPassword(password);
  await u.save();
  console.log('\n==============================================');
  console.log(' Yönetici hesabı oluşturuldu');
  console.log(`  E-posta: ${email}`);
  if (!env.SEED_ADMIN_PASSWORD) console.log(`  Şifre  : ${password}   <-- güvenli bir yere kaydedin`);
  console.log('==============================================\n');
}

async function wipeContent() {
  const docs = [
    ...(await Product.find().lean()).flatMap((p) => p.images),
    ...(await Slide.find().lean()).map((s) => s.image),
    ...(await Sector.find().lean()).map((s) => s.image),
  ];
  const s = await Settings.findOne().lean();
  if (s) docs.push(s.about?.image, s.quality?.image, s.home?.qualityImage, ...(s.values || []).map((v) => v.image));
  await Promise.all(docs.filter(Boolean).map(deleteImage));
  await Promise.all([Category.deleteMany({}), Product.deleteMany({}), Slide.deleteMany({}), Sector.deleteMany({}), Settings.deleteMany({}), Message.deleteMany({})]);
}

/** Mevcut kurulumda görseli olmayan değer kartlarına örnek görsel ekler (aynı sıradaki örnek kayıttan). */
async function backfillValueImages() {
  const s = await Settings.findOne({ key: 'site' });
  if (!s?.values?.length) return;
  let changed = 0;
  for (const [i, v] of s.values.entries()) {
    const src = data.settings.values[i];
    if (v.image?.url || !src?.img) continue;
    v.image = await image(src.img, v.title?.toObject?.() || v.title);
    changed++;
  }
  if (changed) {
    await s.save();
    console.log(`Değer kartlarına ${changed} görsel eklendi.`);
  }
}

/** Kategorileri ve ürünleri catalog.js'ten oluşturur. Aynı isimli ürünlerin adresine gramaj eklenir. */
async function seedCatalog() {
  console.log('Kategoriler...');
  const catMap = {};
  for (const [i, c] of data.categories.entries()) {
    const doc = await Category.create({ name: c.name, slug: c.slug, description: c.description, order: i });
    catMap[c.key] = doc._id;
  }

  console.log('Ürünler (görseller indiriliyor, ilk seferde biraz sürebilir)...');
  const used = new Set();
  for (const [i, p] of data.products.entries()) {
    const { cat, img, ...rest } = p;
    let slug = slugify(rest.name.tr);
    if (used.has(slug)) slug = slugify(`${rest.name.tr} ${rest.weight || i}`);
    used.add(slug);
    await Product.create({ ...rest, slug, category: catMap[cat], images: [await image(img, rest.name)], order: i });
    process.stdout.write('.');
  }
  console.log();
}

/** Yalnızca kategori ve ürünleri siler, katalogdan yeniden oluşturur. Diğer içerikler korunur. */
async function replaceCatalog() {
  const imgs = (await Product.find().lean()).flatMap((p) => p.images || []);
  await Promise.all(imgs.filter(Boolean).map(deleteImage));
  await Promise.all([Product.deleteMany({}), Category.deleteMany({})]);
  await seedCatalog();
  console.log(`Katalog güncellendi: ${data.categories.length} kategori, ${data.products.length} ürün.`);
}

async function main() {
  await connectDB();
  if (process.argv.includes('--catalog')) return replaceCatalog();
  await ensureAdmin();

  const hasContent = (await Product.estimatedDocumentCount()) > 0;
  if (hasContent && !force) {
    await backfillValueImages();
    console.log('İçerik zaten mevcut. Yeniden yüklemek için: npm run seed -- --force');
    return;
  }
  if (force) await wipeContent();

  await seedCatalog();

  console.log('Slider...');
  for (const [i, s] of data.slides.entries()) {
    const { img, ...rest } = s;
    await Slide.create({ ...rest, image: await image(img, rest.title), order: i });
  }

  console.log('Hizmet noktaları...');
  for (const [i, s] of data.sectors.entries()) {
    const { img, ...rest } = s;
    await Sector.create({ ...rest, slug: slugify(rest.title.tr), image: await image(img, rest.title), order: i });
  }

  console.log('Site içerikleri...');
  const st = structuredClone(data.settings);
  st.about.image = await image(data.imagesFor.aboutImage, undefined, 'kurumsal');
  st.quality.image = await image(data.imagesFor.qualityImage, undefined, 'uretim-kalite');
  st.home.qualityImage = await image(data.imagesFor.homeQualityImage, undefined, 'anasayfa-kalite');
  st.values = await Promise.all(st.values.map(async ({ img, ...v }) => ({ ...v, image: await image(img, v.title) })));
  await Settings.create({ key: 'site', ...st });

  console.log('Örnek form kayıtları...');
  await Message.insertMany(data.sampleMessages.map((m) => ({ ...m, kvkkAcceptedAt: new Date() })));

  console.log('Tamamlandı ✔');
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => disconnectDB());
