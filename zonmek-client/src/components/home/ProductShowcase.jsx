import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useProducts, useSite } from '../../api/hooks';
import { useT } from '../../i18n';
import SectionHeading from '../ui/SectionHeading';
import ProductCard from '../ui/ProductCard';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';

export function CategoryTabs({ categories, value, onChange }) {
  const { t, tx } = useT();
  const items = [{ slug: '', name: null }, ...categories];
  return (
    <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0" role="tablist">
      {items.map((c) => {
        const active = value === c.slug;
        return (
          <button
            key={c.slug || 'all'}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(c.slug)}
            className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-300 ${active ? 'text-white' : 'text-fg/70 hover:bg-bg-alt hover:text-fg'}`}
          >
            {active && <motion.span layoutId="cat-pill" className="absolute inset-0 -z-0 rounded-full bg-orange shadow-[0_8px_24px_-8px_rgba(245,124,0,0.7)]" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="relative">{c.name ? tx(c.name) : t('common.all')}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function ProductShowcase() {
  const { data: site } = useSite();
  const { t, tx } = useT();
  const [cat, setCat] = useState('');
  const { data } = useProducts(cat ? { category: cat } : { featured: 'true' });
  const items = (data?.items || []).slice(0, 8);
  const h = site?.settings?.home;

  return (
    <section className="bg-bg-alt py-24 sm:py-32">
      <div className="container-z">
        <SectionHeading eyebrow={t('home.products')} title={tx(h?.productsTitle)} text={tx(h?.productsText)} align="center" />
        <Reveal className="mt-10">
          <CategoryTabs categories={site?.categories || []} value={cat} onChange={setCat} />
        </Reveal>
        <motion.div layout className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((p, i) => (
              <motion.div
                key={p._id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0, transition: { delay: i * 0.05 } }}
                exit={{ opacity: 0, scale: 0.94 }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        <div className="mt-14 text-center">
          <Button to={cat ? `/urunler?kategori=${cat}` : '/urunler'} variant="dark" arrow>
            {t('common.allProducts')}
          </Button>
        </div>
      </div>
    </section>
  );
}
