import request from 'supertest';
import { app, setupDB, teardownDB, createUser, agent, PASSWORD } from './helpers.js';

beforeAll(async () => {
  await setupDB();
  await createUser('admin@test.local', 'admin');
  await createUser('editor@test.local', 'editor');
  await createUser('lock@test.local', 'editor');
});
afterAll(teardownDB);

describe('Kimlik doğrulama ve CSRF', () => {
  test('CSRF jetonu olmadan POST reddedilir', async () => {
    const r = await request(app).post('/api/auth/login').send({ email: 'admin@test.local', password: PASSWORD });
    expect(r.status).toBe(403);
  });

  test('yanlış CSRF jetonu reddedilir', async () => {
    const a = await agent();
    const r = await a.post('/api/auth/login').set('X-CSRF-Token', 'a'.repeat(64)).send({ email: 'admin@test.local', password: PASSWORD });
    expect(r.status).toBe(403);
  });

  test('hatalı şifre 401 döner ve kullanıcının var olup olmadığını sızdırmaz', async () => {
    const a = await agent();
    const r1 = await a.send('post', '/api/auth/login', { email: 'admin@test.local', password: 'yanlis' });
    const r2 = await a.send('post', '/api/auth/login', { email: 'yok@test.local', password: 'yanlis' });
    expect(r1.status).toBe(401);
    expect(r2.status).toBe(401);
    expect(r1.body.error).toBe(r2.body.error);
  });

  test('başarılı giriş httpOnly + SameSite=Strict çerez verir, şifre hash dönmez', async () => {
    const a = await agent();
    const r = await a.send('post', '/api/auth/login', { email: 'admin@test.local', password: PASSWORD });
    expect(r.status).toBe(200);
    const cookie = r.headers['set-cookie'].find((c) => c.startsWith('zonmek_session='));
    expect(cookie).toMatch(/HttpOnly/);
    expect(cookie).toMatch(/SameSite=Strict/);
    expect(JSON.stringify(r.body)).not.toMatch(/passwordHash|\$2[aby]\$/);
    const me = await a.get('/api/auth/me');
    expect(me.body.user.email).toBe('admin@test.local');
  });

  test('NoSQL operatörü ile giriş denemesi reddedilir', async () => {
    const a = await agent();
    const r = await a.send('post', '/api/auth/login', { email: { $gt: '' }, password: { $gt: '' } });
    expect(r.status).toBe(400);
  });

  test('5 hatalı denemeden sonra hesap kilitlenir', async () => {
    const a = await agent();
    for (let i = 0; i < 5; i++) await a.send('post', '/api/auth/login', { email: 'lock@test.local', password: 'yanlis' });
    const r = await a.send('post', '/api/auth/login', { email: 'lock@test.local', password: PASSWORD });
    expect(r.status).toBe(423);
  });

  test('sahte / değiştirilmiş JWT reddedilir', async () => {
    const r = await request(app).get('/api/admin/dashboard').set('Cookie', 'zonmek_session=eyJhbGciOiJub25lIn0.eyJzdWIiOiIxIn0.');
    expect(r.status).toBe(401);
  });

  test('şifre değişince eski oturumlar geçersiz olur', async () => {
    const a = await agent({ login: 'editor@test.local' });
    const b = await agent({ login: 'editor@test.local' });
    const r = await a.send('post', '/api/auth/password', { currentPassword: PASSWORD, newPassword: 'Yeni-Sifre-2026x' });
    expect(r.status).toBe(200);
    expect((await a.get('/api/auth/me')).status).toBe(200); // yeni çerez verildi
    expect((await b.get('/api/auth/me')).status).toBe(401); // diğer oturum kapandı
  });

  test('çıkış yapınca oturum kapanır', async () => {
    const a = await agent({ login: 'admin@test.local' });
    await a.send('post', '/api/auth/logout');
    expect((await a.get('/api/auth/me')).status).toBe(401);
  });
});

describe('Yetkilendirme', () => {
  test('oturumsuz yönetim isteği 401', async () => {
    expect((await request(app).get('/api/admin/products')).status).toBe(401);
  });

  test('editör kullanıcı yönetimine erişemez', async () => {
    const a = await agent({ login: 'editor@test.local', password: 'Yeni-Sifre-2026x' });
    expect((await a.get('/api/admin/users')).status).toBe(403);
    expect((await a.get('/api/admin/products')).status).toBe(200);
  });

  test('zayıf şifreyle kullanıcı oluşturulamaz; son yönetici pasifleştirilemez', async () => {
    const a = await agent({ login: 'admin@test.local' });
    const weak = await a.send('post', '/api/admin/users', { name: 'X', email: 'x@test.local', password: '123456' });
    expect(weak.status).toBe(400);
    const me = (await a.get('/api/auth/me')).body.user;
    const r = await a.send('put', `/api/admin/users/${me.id}`, { active: false });
    expect(r.status).toBe(400);
  });
});
