import { useRef } from 'react';
import { Search, X } from 'lucide-react';
import { useT } from '../../i18n';

/** Türkçe karakter ve büyük/küçük harf duyarsız karşılaştırma için sadeleştirir */
export const norm = (s = '') =>
  s
    .toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i');

const haystack = (p) =>
  norm(
    [p.name?.tr, p.name?.en, p.shortDescription?.tr, p.shortDescription?.en, p.weight, p.category?.name?.tr, p.category?.name?.en]
      .filter(Boolean)
      .join(' ')
  );

export default function ProductSearch({ value, onChange, count, className = 'mb-10' }) {
  const { t } = useT();
  const ref = useRef(null);
  return (
    <div className={`mx-auto max-w-2xl ${className}`}>
      <div className="group relative">
        <Search className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted transition-colors group-focus-within:text-orange" />
        <input
          ref={ref}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && onChange('')}
          placeholder={t('product.search')}
          aria-label={t('product.search')}
          className="w-full rounded-full border border-line bg-surface py-4 pr-14 pl-14 text-base text-fg shadow-soft transition outline-none placeholder:text-muted/70 focus:border-orange focus:shadow-warm focus:ring-4 focus:ring-[var(--ring)] [&::-webkit-search-cancel-button]:hidden"
        />
        {value && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              ref.current?.focus();
            }}
            aria-label={t('product.clearSearch')}
            className="absolute top-1/2 right-3 grid size-9 -translate-y-1/2 place-items-center rounded-full text-muted transition hover:rotate-90 hover:bg-bg-alt hover:text-orange"
          >
            <X className="size-4" />
          </button>
        )}
      </div>
      {value && count > 0 && (
        <p className="mt-3 text-center text-sm text-muted" aria-live="polite">
          <span className="font-semibold text-orange">{count}</span> {t('product.results')}
        </p>
      )}
    </div>
  );
}

/** Ürün listesini arama metnine göre süzer (tüm kelimeler eşleşmeli) */
export function filterProducts(list = [], q = '') {
  const words = norm(q).split(/\s+/).filter(Boolean);
  if (!words.length) return list || [];
  return (list || []).filter((p) => {
    const h = haystack(p);
    return words.every((w) => h.includes(w));
  });
}
