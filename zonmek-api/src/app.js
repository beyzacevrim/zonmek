import path from 'node:path';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { sanitizeInput } from './middleware/sanitize.js';
import { csrfProtection } from './middleware/csrf.js';
import { apiLimiter } from './middleware/rateLimit.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import publicRoutes from './routes/public.js';
import authRoutes from './routes/auth.js';
import adminRoutes from './routes/admin/index.js';
import { Product } from './models/index.js';

// Docker kurulumunda bu başlıkları nginx ekler (zonmek-client/nginx.conf); burada aynısı.
const SITE_CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; " +
  "font-src 'self'; connect-src 'self'; frame-src https://www.google.com; frame-ancestors 'none'; " +
  "base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests";

/** Ön yüzün derlenmiş dosyaları + SPA yönlendirmesi (yalnızca /api ve /uploads dışındaki GET'ler). */
function serveClient(dist) {
  const router = express.Router();
  const siteHeaders = (res) => {
    res.set({
      'Content-Security-Policy': SITE_CSP,
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
      'Cross-Origin-Opener-Policy': 'same-origin',
    });
  };
  router.use((req, res, next) => {
    if ((req.method !== 'GET' && req.method !== 'HEAD') || /^\/(api|uploads)(\/|$)/.test(req.path)) return next();
    siteHeaders(res);
    next();
  });
  router.use(
    '/assets',
    express.static(path.join(dist, 'assets'), { index: false, dotfiles: 'deny', immutable: true, maxAge: '365d', fallthrough: false })
  );
  router.use(
    express.static(dist, {
      index: false,
      dotfiles: 'deny',
      setHeaders: (res) => res.set('Cache-Control', 'no-cache'),
    })
  );
  router.get(/^(?!\/(api|uploads)(\/|$)).*/, (req, res) => {
    res.set('Cache-Control', 'no-cache');
    res.sendFile(path.join(dist, 'index.html'));
  });
  return router;
}

const SITEMAP_PAGES = ['/', '/kurumsal', '/urunler', '/uretim-kalite', '/hizmet-noktalari', '/teklif-al', '/iletisim', '/siparis-ver'];
const xmlEsc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);

/** Arama motorları için site haritası: sabit sayfalar + yayındaki ürünler. */
async function sitemap(req, res, next) {
  try {
    const base = env.PUBLIC_URL.replace(/\/+$/, '');
    const products = await Product.find({ active: true }).select('slug updatedAt').sort({ order: 1 }).lean();
    const url = (loc, lastmod) =>
      `<url><loc>${xmlEsc(base + loc)}</loc>${lastmod ? `<lastmod>${new Date(lastmod).toISOString().slice(0, 10)}</lastmod>` : ''}</url>`;
    const body = [
      ...SITEMAP_PAGES.map((p) => url(p)),
      ...products.map((p) => url(`/urunler/${encodeURIComponent(p.slug)}`, p.updatedAt)),
    ].join('');
    res
      .type('application/xml')
      .set('Cache-Control', 'public, max-age=3600')
      .send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`);
  } catch (e) {
    next(e);
  }
}

const BAKIM_SAYFASI = `<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>ZONMEK A.Ş.</title>
<style>
:root{--bg:#f8f1e6;--fg:#2e2e2e;--muted:#6b6259;--accent:#f57c00}
@media (prefers-color-scheme:dark){:root{--bg:#1f1d1b;--fg:#f3ece2;--muted:#b3a89b}}
*{box-sizing:border-box}html,body{height:100%;margin:0}
body{background:var(--bg);color:var(--fg);font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
display:flex;align-items:center;justify-content:center;padding:24px 16px;text-align:center}
main{max-width:440px}img{width:180px;height:auto;margin-bottom:28px}
h1{font-size:22px;margin:0 0 12px;font-weight:600}p{margin:0;color:var(--muted)}
.imza{margin-top:20px;color:var(--accent);font-weight:600;letter-spacing:.02em}
.cizgi{width:48px;height:3px;background:var(--accent);border-radius:2px;margin:20px auto}
</style></head><body><main>
<picture><source srcset="/brand/logo-light.webp" media="(prefers-color-scheme: dark)"><img src="/brand/logo.webp" alt="ZONMEK A.Ş."></picture>
<h1>Çok yakında sizlerleyiz</h1>
<div class="cizgi"></div>
<p>Web sitemiz hazırlanıyor. Ürünlerimizi, üretimimizi ve hizmet noktalarımızı çok yakında burada sizlerle buluşturacağız.</p>
<p class="imza">Mayasında Emek Var</p>
</main></body></html>`;

/** BAKIM_MODU=true iken her istek (logo hariç) "çok yakında" sayfası alır. 503 + Retry-After:
 *  arama motorlarına "geçici" der, siteyi dizinden düşürmez. */
function maintenance(req, res, next) {
  if (/^\/brand\/[\w.-]+\.(webp|png)$/.test(req.path) && (req.method === 'GET' || req.method === 'HEAD')) return next();
  res
    .status(503)
    .set({
      'Retry-After': '86400',
      'Cache-Control': 'no-store',
      'Content-Security-Policy': "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; frame-ancestors 'none'",
      'X-Content-Type-Options': 'nosniff',
    });
  if (req.path.startsWith('/api/')) return res.json({ error: 'Çok yakında' });
  res.type('html').send(BAKIM_SAYFASI);
}

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', env.TRUST_PROXY);
  app.set('query parser', 'simple'); // iç içe nesne query'leri (?a[$ne]=) devre dışı
  if (env.BAKIM_MODU) app.use(maintenance);

  app.use(
    helmet({
      contentSecurityPolicy: { directives: { defaultSrc: ["'none'"], imgSrc: ["'self'", 'data:'], frameAncestors: ["'none'"] } },
      crossOriginResourcePolicy: { policy: 'same-site' },
    })
  );
  if (env.corsOrigins.length) {
    app.use(cors({ origin: env.corsOrigins, credentials: true, methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] }));
  }

  app.use(express.json({ limit: '200kb' }));
  app.use(cookieParser());
  app.use(sanitizeInput);

  if (!env.isTest) {
    app.use((req, res, next) => {
      const t = Date.now();
      res.on('finish', () => logger.http(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - t}ms`));
      next();
    });
  }

  // Yüklenen görseller (yerel depolama). Yalnızca dosya; dizin listeleme yok.
  if (env.STORAGE_PROVIDER === 'local') {
    app.use(
      '/uploads',
      helmet.contentSecurityPolicy({ directives: { defaultSrc: ["'none'"], imgSrc: ["'self'"] } }),
      (req, res, next) => {
        res.set('X-Content-Type-Options', 'nosniff');
        res.set('Cross-Origin-Resource-Policy', 'cross-origin');
        next();
      },
      express.static(path.resolve(env.UPLOAD_DIR), {
        index: false,
        dotfiles: 'deny',
        immutable: true,
        maxAge: '365d',
        fallthrough: false,
      })
    );
  }

  app.use('/api', apiLimiter, csrfProtection);
  app.use('/api', publicRoutes);
  app.use('/api/auth', authRoutes);
  app.use('/api/admin', adminRoutes);

  app.get('/sitemap.xml', sitemap);

  if (env.CLIENT_DIST) app.use(serveClient(path.resolve(env.CLIENT_DIST)));

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
