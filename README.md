# ZONMEK A.Ş. Kurumsal Web Sitesi

**Mayasında Emek Var.** React + Node.js + MongoDB ile geliştirilmiş kurumsal site ve yönetim paneli.

Canlı site: **https://zonmek.com.tr**

![Anasayfa](docs/ekran-goruntuleri/anasayfa.webp)

## Ekran görüntüleri

| Ürünler | Ürün detayı |
|---|---|
| ![Ürünler](docs/ekran-goruntuleri/urunler.webp) | ![Ürün detayı](docs/ekran-goruntuleri/urun-detay.webp) |
| **Sipariş (WhatsApp ile)** | **Üretim & Kalite** |
| ![Sipariş](docs/ekran-goruntuleri/siparis.webp) | ![Üretim ve kalite](docs/ekran-goruntuleri/uretim-kalite.webp) |

**Mobil görünüm**

![Mobil görünüm](docs/ekran-goruntuleri/mobil.webp)

## Proje yapısı

```
zonmek-workspace/
├── zonmek-api/        Express 5 + Mongoose API (ESM)
├── zonmek-client/     React 19 + Vite + Tailwind 4 arayüz ve yönetim paneli
├── kurumsal-kimlik/   Logo ve kurumsal kimlik dosyaları
├── deploy/            Mongo ilk kurulum betiği, cPanel güncelleme paketi betiği
├── docs/              Ekran görüntüleri
└── docker-compose.yml mongo + api + web (nginx) [+ cloudflared]
```

## Geliştirme ortamı

Gereksinimler: Node 24, yerelde çalışan MongoDB (veya `docker run -p 127.0.0.1:27017:27017 mongo:7`).

```bash
# API
cd zonmek-api
cp .env.example .env          # JWT_SECRET'ı doldurun: openssl rand -hex 48
npm install
npm run seed                  # örnek veri + yönetici hesabı (şifre ekrana bir kez yazılır)
npm run dev                   # http://localhost:4000

# Arayüz (ayrı terminal)
cd zonmek-client
npm install
npm run dev                   # http://localhost:5173  (/api ve /uploads API'ye proxy'lenir)
```

- Site: http://localhost:5173
- Yönetim paneli: http://localhost:5173/yonetim

`npm run seed -- --force` içerikleri silip örnek verileri yeniden yükler (kullanıcılar korunur).

Testler: `cd zonmek-api && npm test` (ayrı `zonmek_test` veritabanını kullanır).

## Canlı ortam (Docker Compose)

```bash
cp .env.example .env     # tüm şifreleri doldurun (openssl rand -hex 32)
docker compose up -d --build
docker compose exec api node src/seed/seed.js      # ilk kurulumda bir kez
docker compose --profile tunnel up -d              # Cloudflare Tunnel (TUNNEL_TOKEN gerekli)
```

Hiçbir port dışarı açılmaz. Tunnel yönlendirmesi: `http://web:8080`.
Mongo, uygulama için yalnızca `zonmek` veritabanına yetkili ayrı bir kullanıcıyla erişilir.

## Yönetim panelinden düzenlenebilenler

- **Ürünler:** ad, kategori, gramaj, görseller (çoklu, kapak), açıklamalar, içindekiler, alerjen, raf ömrü, ambalaj, etiketler, öne çıkarma, yayın durumu, sıralama
- **Kategoriler**, **Anasayfa slider** (görsel + slogan + buton), **Hizmet noktaları**
- **Site içerikleri:** iletişim bilgileri ve harita, anasayfa metinleri, kurumsal (hikâye, vizyon, misyon), üretim ve kalite adımları, değerler, rakamlar, yol haritası, sosyal medya, KVKK ve çerez metinleri, SEO, form bildirim e-postası
- **Talepler:** iletişim, kurumsal teklif ve bayilik formları; durum takibi ve iç not
- **Kullanıcılar:** yönetici veya editör rolü

Tüm içerikler Türkçe (ana dil) ve İngilizce girilebilir. İngilizce boş bırakılırsa Türkçesi gösterilir.

## Güvenlik önlemleri

- Oturum JWT ile tutulur; çerez `httpOnly`, `Secure` (canlıda) ve `SameSite=Strict`. Şifre değişince diğer oturumlar kapanır.
- Durum değiştiren tüm isteklerde double-submit CSRF jetonu istenir.
- Şifreler bcrypt (12 tur) ile saklanır. Güçlü şifre politikası uygulanır. 5 hatalı denemede hesap 15 dakika kilitlenir. Giriş yanıtlarında zamanlama eşitlenir, böylece kullanıcının var olup olmadığı sızmaz.
- Rate limit: genel API, giriş, form ve yükleme uç noktaları için ayrı ayrı. Nginx, istemcinin gönderdiği `X-Forwarded-For` başlığını ezer, sahte IP ile limit atlatılamaz.
- Girdi doğrulama:
  - Tüm girdiler Joi ile doğrulanır ve bilinmeyen alanlar atılır.
  - `$`, `.` ve `__proto__` içeren anahtarlar temizlenir; Mongoose `sanitizeFilter` açıktır (NoSQL enjeksiyonu ve prototype pollution).
  - Arama ifadeleri regex için kaçışlanır.
- Görsel yükleme:
  - MIME beyaz listesi uygulanır.
  - Asıl doğrulama sharp ile içerik çözümlenerek yapılır.
  - Görseller yeniden kodlanarak EXIF ve metaveri silinir; dosyalar rastgele adlandırılır.
  - SVG kabul edilmez, boyut sınırı vardır, dizin geçişi engellenir.
- XSS:
  - İçerik HTML olarak yorumlanmaz (`dangerouslySetInnerHTML` yok).
  - Bağlantılar yalnızca site içi veya `https` olabilir; harita adresi yalnızca Google Maps olabilir.
  - Katı CSP uygulanır; satır içi script yoktur.
- Diğer:
  - Helmet ve güvenlik başlıkları kullanılır.
  - Hata yanıtları iç ayrıntı sızdırmaz.
  - Yönetim yanıtları `no-store` ile önbelleğe alınmaz.
  - Konteynerler root olmayan kullanıcıyla, salt okunur dosya sistemiyle ve `cap_drop: ALL` ayarıyla çalışır.

## Yapılacaklar (içerik)

- Örnek görseller Unsplash'ten geçicidir: gerçek ürün ve tesis fotoğraflarını panelden değiştirin.
- İletişim bilgileri, adres, harita ve rakamlar örnektir.
- KVKK ve çerez metinleri örnek şablondur; hukuk danışmanı onayı gerekir.
- SMTP bilgileri girilince form bildirimleri e-postayla gelir. Girilmezse talepler yalnızca panele düşer.
