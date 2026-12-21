import sharp from 'sharp';
import request from 'supertest';
import { app, setupDB, teardownDB, createUser, agent } from './helpers.js';
import { Message } from '../src/models/index.js';

let a;
let category;
beforeAll(async () => {
  await setupDB();
  await createUser();
  a = await agent({ login: 'admin@test.local' });
  category = (await a.send('post', '/api/admin/categories', { name: { tr: 'Ekmekler' } })).body;
});
afterAll(teardownDB);

const png = () => sharp({ create: { width: 64, height: 48, channels: 3, background: '#f57c00' } }).png().toBuffer();

describe('Görsel yükleme', () => {
  test('geçerli görsel webp olarak kaydedilir', async () => {
    const r = await a.post('/api/admin/uploads').set('X-CSRF-Token', a.csrf).attach('file', await png(), { filename: 'a.png', contentType: 'image/png' });
    expect(r.status).toBe(201);
    expect(r.body.url).toMatch(/^\/uploads\/images\/\d{4}\/\d{2}\/a-[a-f0-9]{6}\.webp$/);
    const file = await request(app).get(r.body.url);
    expect(file.status).toBe(200);
    expect(file.headers['content-type']).toBe('image/webp');
  });

  test('görsel kılığındaki SVG / metin reddedilir', async () => {
    const r = await a
      .post('/api/admin/uploads')
      .set('X-CSRF-Token', a.csrf)
      .attach('file', Buffer.from('<svg onload="alert(1)"/>'), { filename: 'x.png', contentType: 'image/png' });
    expect(r.status).toBe(400);
  });

  test('izin verilmeyen MIME türü reddedilir', async () => {
    const r = await a.post('/api/admin/uploads').set('X-CSRF-Token', a.csrf).attach('file', Buffer.from('x'), { filename: 'x.svg', contentType: 'image/svg+xml' });
    expect(r.status).toBe(400);
  });

  test('dizin geçişi engellenir', async () => {
    const r = await request(app).get('/uploads/..%2f..%2fpackage.json');
    expect([400, 403, 404]).toContain(r.status);
  });
});

describe('Ürünler', () => {
  test('slug otomatik üretilir, çakışmada numaralandırılır; public detay ilgili ürünleri döner', async () => {
    const p1 = await a.send('post', '/api/admin/products', { name: { tr: 'Köy Ekmeği' }, category: category._id });
    const p2 = await a.send('post', '/api/admin/products', { name: { tr: 'Köy Ekmeği' }, category: category._id });
    expect(p1.status).toBe(201);
    expect(p1.body.slug).toBe('koy-ekmegi');
    expect(p2.body.slug).toBe('koy-ekmegi-2');
    const d = await request(app).get('/api/products/koy-ekmegi');
    expect(d.status).toBe(200);
    expect(d.body.related.map((x) => x.slug)).toEqual(['koy-ekmegi-2']);
  });

  test('yönetim araması çalışır ve regex enjeksiyonu kaçışlanır', async () => {
    const r = await a.get('/api/admin/products?q=köy');
    expect(r.body.total).toBe(2);
    const bad = await a.get('/api/admin/products?q=' + encodeURIComponent('.*('));
    expect(bad.status).toBe(200);
    expect(bad.body.total).toBe(0);
  });

  test('dış adresli / zararlı görsel URL kabul edilmez', async () => {
    const r = await a.send('post', '/api/admin/products', {
      name: { tr: 'X' },
      category: category._id,
      images: [{ url: 'javascript:alert(1)', key: 'images/2026/01/' + 'a'.repeat(32) + '.webp' }],
    });
    expect(r.status).toBe(400);
  });

  test('gizli ürün public listede görünmez', async () => {
    await a.send('post', '/api/admin/products', { name: { tr: 'Gizli' }, category: category._id, active: false });
    const r = await request(app).get('/api/products');
    expect(r.body.items.find((p) => p.name.tr === 'Gizli')).toBeUndefined();
  });

  test('query içindeki operatörler yok sayılır', async () => {
    const r = await request(app).get('/api/products?category[$ne]=x');
    expect(r.status).toBe(200);
  });

  test('ürünü olan kategori silinemez', async () => {
    const r = await a.send('delete', `/api/admin/categories/${category._id}`);
    expect(r.status).toBe(400);
  });
});

describe('Slider ve ayarlar', () => {
  test('javascript: bağlantısı reddedilir', async () => {
    const img = (await a.post('/api/admin/uploads').set('X-CSRF-Token', a.csrf).attach('file', await png(), { filename: 'a.png', contentType: 'image/png' })).body;
    const bad = await a.send('post', '/api/admin/slides', { image: img, title: { tr: 'T' }, buttonLink: 'javascript:alert(1)' });
    expect(bad.status).toBe(400);
    const ok = await a.send('post', '/api/admin/slides', { image: img, title: { tr: 'T' }, buttonLink: '/urunler' });
    expect(ok.status).toBe(201);
  });

  test('bildirim e-postası public API ile sızdırılmaz; kısmi güncelleme diğer alanları korur', async () => {
    await a.send('put', '/api/admin/settings', { notifyEmail: 'gizli@test.local', contact: { phone: '123' } });
    await a.send('put', '/api/admin/settings', { contact: { email: 'info@test.local' } });
    const r = await request(app).get('/api/site');
    expect(JSON.stringify(r.body)).not.toContain('gizli@test.local');
    expect(r.body.settings.contact.phone).toBe('123');
    expect(r.body.settings.contact.email).toBe('info@test.local');
  });

  test('harita adresi yalnızca Google Maps olabilir', async () => {
    const r = await a.send('put', '/api/admin/settings', { contact: { mapEmbedUrl: 'https://evil.example/embed' } });
    expect(r.status).toBe(400);
  });
});

describe('Form talepleri', () => {
  const base = { type: 'contact', name: 'Ali Veli', email: 'ali@example.com', message: 'Merhaba, bilgi almak istiyorum.', kvkk: true };

  test('geçerli iletişim formu kaydedilir', async () => {
    const p = await agent();
    const r = await p.send('post', '/api/messages', base);
    expect(r.status).toBe(201);
    expect(await Message.countDocuments({ email: 'ali@example.com' })).toBe(1);
  });

  test('KVKK onayı olmadan gönderilemez', async () => {
    const p = await agent();
    expect((await p.send('post', '/api/messages', { ...base, kvkk: false })).status).toBe(400);
  });

  test('teklif formunda firma ve telefon zorunlu', async () => {
    const p = await agent();
    expect((await p.send('post', '/api/messages', { ...base, type: 'quote' })).status).toBe(400);
    expect((await p.send('post', '/api/messages', { ...base, type: 'quote', company: 'ABC Catering', phone: '0500 000 00 00' })).status).toBe(201);
  });

  test('bot tuzağı dolu ise kaydedilmez', async () => {
    const p = await agent();
    const before = await Message.countDocuments();
    const r = await p.send('post', '/api/messages', { ...base, website: 'http://spam' });
    expect(r.status).toBe(201);
    expect(await Message.countDocuments()).toBe(before);
  });

  test('status gibi iç alanlar dışarıdan atanamaz', async () => {
    const p = await agent();
    await p.send('post', '/api/messages', { ...base, email: 'x@example.com', status: 'replied', mailSent: true });
    const m = await Message.findOne({ email: 'x@example.com' });
    expect(m.status).toBe('new');
    expect(m.mailSent).toBe(false);
  });

  test('yönetim mesaj aramasında çalışır', async () => {
    const r = await a.get('/api/admin/messages?q=ABC');
    expect(r.status).toBe(200);
    expect(r.body.total).toBe(1);
  });
});
