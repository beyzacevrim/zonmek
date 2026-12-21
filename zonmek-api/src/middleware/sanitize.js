/**
 * NoSQL enjeksiyonu ve prototype pollution'a karşı:
 * `$` ile başlayan, `.` içeren ve __proto__/constructor/prototype anahtarlarını siler.
 * Express 5'te req.query salt okunur olduğu için yalnızca body ve params temizlenir;
 * query parametreleri zaten her rotada Joi ile tip doğrulamasından geçer.
 */
const BAD = new Set(['__proto__', 'constructor', 'prototype']);

function clean(value, depth = 0) {
  if (depth > 20) return undefined;
  if (Array.isArray(value)) return value.map((v) => clean(v, depth + 1));
  if (value && typeof value === 'object') {
    const out = {};
    for (const key of Object.keys(value)) {
      if (BAD.has(key) || key.startsWith('$') || key.includes('.')) continue;
      out[key] = clean(value[key], depth + 1);
    }
    return out;
  }
  return value;
}

export function sanitizeInput(req, res, next) {
  if (req.body && typeof req.body === 'object') req.body = clean(req.body);
  if (req.params) for (const k of Object.keys(req.params)) if (typeof req.params[k] !== 'string') delete req.params[k];
  next();
}
