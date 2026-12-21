/**
 * Yedek alır: veritabanının tüm koleksiyonları (EJSON) + yüklenen görseller, tek bir .tar.gz.
 *
 *   node --env-file=.env src/scripts/backup.js [--dir=<klasör>] [--keep=<adet>]
 *
 * Varsayılan klasör: uygulama klasörünün yanındaki ../backups (güncelleme zip'leri ona dokunmaz).
 * En yeni --keep (varsayılan 8) yedek tutulur, eskiler silinir.
 * Geri yükleme: src/scripts/restore.js
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { connectDB, disconnectDB } from '../config/db.js';

const run = promisify(execFile);
const arg = (name, def) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? def;

const outDir = path.resolve(arg('dir', path.join(process.cwd(), '..', 'backups')));
const keep = Math.max(1, Number(arg('keep', 8)) || 8);
const stamp = new Date().toISOString().replace(/[:T]/g, '-').slice(0, 16); // 2026-12-21-10-30
const name = `zonmek-yedek-${stamp}`;

await connectDB();
const work = await fs.mkdtemp(path.join(os.tmpdir(), 'zonmek-yedek-'));
const root = path.join(work, name);
const { EJSON } = mongoose.mongo.BSON;

try {
  await fs.mkdir(path.join(root, 'db'), { recursive: true });
  const counts = {};
  for (const { name: coll } of await mongoose.connection.db.listCollections().toArray()) {
    const docs = await mongoose.connection.db.collection(coll).find().toArray();
    await fs.writeFile(path.join(root, 'db', `${coll}.json`), EJSON.stringify(docs, { relaxed: false }));
    counts[coll] = docs.length;
  }
  await fs.writeFile(path.join(root, 'bilgi.json'), JSON.stringify({ tarih: new Date().toISOString(), kayitlar: counts }, null, 2));

  if (env.STORAGE_PROVIDER === 'local') {
    await fs.cp(path.resolve(env.UPLOAD_DIR), path.join(root, 'uploads'), { recursive: true });
  }

  await fs.mkdir(outDir, { recursive: true });
  const file = path.join(outDir, `${name}.tar.gz`);
  await run('tar', ['-czf', file, '-C', work, name]);
  const { size } = await fs.stat(file);
  console.log(`Yedek alındı: ${file} (${(size / 1024 / 1024).toFixed(1)} MB) ${JSON.stringify(counts)}`);

  const old = (await fs.readdir(outDir)).filter((f) => /^zonmek-yedek-.*\.tar\.gz$/.test(f)).sort().reverse().slice(keep);
  for (const f of old) {
    await fs.rm(path.join(outDir, f));
    console.log(`Eski yedek silindi: ${f}`);
  }
} finally {
  await fs.rm(work, { recursive: true, force: true });
  await disconnectDB();
}
