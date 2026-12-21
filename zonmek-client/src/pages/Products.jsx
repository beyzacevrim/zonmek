import { useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { AnimatePresence, motion } from 'framer-motion';
import { useProducts, useSite } from '../api/hooks';
import { useT } from '../i18n';
import Seo from '../components/ui/Seo';
import PageHero from '../components/ui/PageHero';
import ProductCard from '../components/ui/ProductCard';
import { CategoryTabs } from '../components/home/ProductShowcase';
import CtaBand from '../components/home/CtaBand';
import { Loading, ErrorState } from '../components/ui/States';
import ProductSearch, { filterProducts } from '../components/ui/ProductSearch';

export default function Products() {
  const { t, tx } = useT();
  const [params, setParams] = useSearchParams();
  const cat = params.get('kategori') || '';
  const q = params.get('ara') || '';
  const { data: site } = useSite();
  const { data, error, isLoading } = useProducts({ category: cat });
  const activeCat = site?.categories?.find((c) => c.slug === cat);
  const all = data?.items;
  const items = useMemo(() => filterProducts(all, q), [all, q]);

  const update = (next) => {
    const merged = { kategori: cat, ara: q, ...next };
    setParams(Object.fromEntries(Object.entries(merged).filter(([, v]) => v)), { replace: true });
  };

  return (
    <>
      <Seo title={t('nav.products')} />
      <PageHero
        eyebrow={t('nav.products')}
        title={tx(site?.settings?.home?.productsTitle) || t('nav.products')}
        lead={activeCat ? tx(activeCat.description) : tx(site?.settings?.home?.productsText)}
        image={all?.[0]?.images?.[0]}
      />
      <section className="py-12 sm:py-24">
        <div className="container-z">
          <ProductSearch value={q} onChange={(v) => update({ ara: v })} count={items.length} />
          <CategoryTabs categories={site?.categories || []} value={cat} onChange={(v) => update({ kategori: v })} />
          {isLoading ? (
            <Loading />
          ) : error ? (
            <ErrorState />
          ) : items.length === 0 ? (
            <div className="py-24 text-center text-muted">
              {q ? (
                <>
                  <p>
                    <span className="font-semibold text-fg">“{q}”</span> {t('product.noResults')}
                  </p>
                  <button type="button" onClick={() => update({ ara: '' })} className="mt-4 text-sm font-semibold text-orange hover:underline">
                    {t('product.clearSearch')}
                  </button>
                </>
              ) : (
                <p>{t('product.empty')}</p>
              )}
            </div>
          ) : (
            <motion.div layout className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {items.map((p, i) => (
                  <motion.div key={p._id} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0, transition: { delay: Math.min(i, 8) * 0.04 } }} exit={{ opacity: 0, scale: 0.95 }}>
                    <ProductCard product={p} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
