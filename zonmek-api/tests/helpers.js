import fs from 'node:fs/promises';
import mongoose from 'mongoose';
import request from 'supertest';
import { connectDB } from '../src/config/db.js';
import { createApp } from '../src/app.js';
import { User } from '../src/models/index.js';

export const app = createApp();

export async function setupDB() {
  await connectDB(process.env.MONGO_URI);
  await mongoose.connection.db.dropDatabase();
}
export async function teardownDB() {
  await mongoose.connection.db.dropDatabase();
  await mongoose.disconnect();
  await fs.rm('tests/.uploads', { recursive: true, force: true });
}

export const PASSWORD = 'Guclu-Sifre-2026';

export async function createUser(email = 'admin@test.local', role = 'admin') {
  const u = new User({ name: 'Test', email, role });
  await u.setPassword(PASSWORD);
  await u.save();
  return u;
}

/** CSRF jetonu alınmış, isteğe bağlı oturum açmış bir ajan döner */
export async function agent({ login, password = PASSWORD } = {}) {
  const a = request.agent(app);
  const { body } = await a.get('/api/csrf');
  a.csrf = body.csrfToken;
  a.send = (method, url, data) => a[method](url).set('X-CSRF-Token', a.csrf).send(data);
  if (login) {
    const r = await a.send('post', '/api/auth/login', { email: login, password });
    if (r.status !== 200) throw new Error('login failed ' + r.status);
  }
  return a;
}
