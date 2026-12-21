import fs from 'node:fs/promises';
import path from 'node:path';
import { env } from '../../config/env.js';

const root = path.resolve(env.UPLOAD_DIR);

function resolveKey(key) {
  const full = path.resolve(root, key);
  // Yol geçişi (path traversal) engeli
  if (!full.startsWith(root + path.sep)) throw new Error('Geçersiz dosya anahtarı');
  return full;
}

export const localStorage = {
  async put(key, buffer) {
    const full = resolveKey(key);
    await fs.mkdir(path.dirname(full), { recursive: true });
    await fs.writeFile(full, buffer, { flag: 'wx' });
    return `/uploads/${key}`;
  },
  async remove(key) {
    try {
      await fs.unlink(resolveKey(key));
    } catch (e) {
      if (e.code !== 'ENOENT') throw e;
    }
  },
  rootDir: root,
};
