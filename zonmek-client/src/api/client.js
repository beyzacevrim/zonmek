import axios from 'axios';

/**
 * Tüm istekler aynı kökene (/api) gider; oturum httpOnly çerezde tutulur.
 * Durum değiştiren isteklerde CSRF jetonu X-CSRF-Token başlığıyla gönderilir.
 */
export const api = axios.create({ baseURL: '/api', withCredentials: true, timeout: 30000 });

let csrfToken = null;
let csrfPromise = null;

async function ensureCsrf(force = false) {
  if (csrfToken && !force) return csrfToken;
  if (!csrfPromise || force) {
    csrfPromise = axios.get('/api/csrf', { withCredentials: true }).then((r) => (csrfToken = r.data.csrfToken));
  }
  return csrfPromise;
}

api.interceptors.request.use(async (config) => {
  const m = (config.method || 'get').toLowerCase();
  if (!['get', 'head', 'options'].includes(m)) {
    config.headers['X-CSRF-Token'] = await ensureCsrf();
  }
  return config;
});

api.interceptors.response.use(
  (r) => r,
  async (error) => {
    const cfg = error.config;
    // CSRF çerezi süresi dolmuşsa bir kez yenileyip tekrar dene
    if (error.response?.status === 403 && /Güvenlik doğrulaması/.test(error.response?.data?.error || '') && !cfg._retried) {
      cfg._retried = true;
      cfg.headers['X-CSRF-Token'] = await ensureCsrf(true);
      return api(cfg);
    }
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zonmek:unauthorized'));
    }
    return Promise.reject(error);
  }
);

export const fetcher = (url) => api.get(url).then((r) => r.data);

/** API hatasından kullanıcıya gösterilecek mesaj */
export function errorMessage(err, fallback = 'Bir hata oluştu') {
  const d = err?.response?.data;
  if (d?.details && Array.isArray(d.details) && d.details[0]?.message) {
    return `${d.error}: ${d.details.map((x) => x.message).join(', ')}`;
  }
  return d?.error || err?.message || fallback;
}
