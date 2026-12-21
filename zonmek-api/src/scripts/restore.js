/**
 * backup.js ile alınmış bir yedeği geri yükler. MEVCUT VERİNİN ÜZERİNE YAZAR.
 *
 *   node --env-file=.env src/scripts/restore.js <yedek.tar.gz>            -> yalnızca içeriği gösterir
 *   node --env-file=.env src/scripts/restore.js <yedek.tar.gz> --evet     -> geri yükler
 *   ... --sadece-db / --sadece-gorseller ile tek kısmı geri yükleyebilirsiniz.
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
const file = process.argv.slice(2).find((a) => !a.startsWith('--'));
const confirmed = process.argv.includes('--evet');
const onlyDb = process.argv.includes('--sadece-db');
const onlyImages = process.argv.includes('--sadece-gorseller');

if (!file) {
  console.error('Kullanım: node --env-file=.env src/scripts/restore.js <yedek.tar.gz> [--evet]');
  process.exit(1);
}

const work = await fs.mkdtemp(path.join(os.tmpdir(), 'zonmek-geri-'));
try {
  await run('tar', ['-xzf', path.resolve(file), '-C', work]);
  const [dir] = await fs.readdir(work);
  const root = path.join(work, dir);
  const info = JSON.parse(await fs.readFile(path.join(root, 'bilgi.json'), 'utf8'));
  console.log(`Yedek tarihi: ${info.tarih}\nKayıtlar: ${JSON.stringify(info.kayitlar)}`);

  if (!confirmed) {
    console.log('\nBu yalnızca bir önizlemeydi. Geri yüklemek için komutun sonuna --evet ekleyin (mevcut verinin üzerine yazar).');
    process.exit(0);
  }

  if (!onlyImages) {
    await connectDB();
    const { EJSON } = mongoose.mongo.BSON;
    for (const f of await fs.readdir(path.join(root, 'db'))) {
      const coll = f.replace(/\.json$/, '');
      const docs = EJSON.parse(await fs.readFile(path.join(root, 'db', f), 'utf8'), { relaxed: false });
      const c = mongoose.connection.db.collection(coll);
      await c.deleteMany({});
      if (docs.length) await c.insertMany(docs);
      console.log(`  ${coll}: ${docs.length} kayıt geri yüklendi`);
    }
    await disconnectDB();
  }

  if (!onlyDb && env.STORAGE_PROVIDER === 'local') {
    const src = path.join(root, 'uploads');
    if (await fs.stat(src).catch(() => null)) {
      await fs.cp(src, path.resolve(env.UPLOAD_DIR), { recursive: true });
      console.log('  Görseller geri yüklendi.');
    }
  }
  console.log('Geri yükleme tamamlandı. Uygulamayı yeniden başlatın.');
} finally {
  await fs.rm(work, { recursive: true, force: true });
}
