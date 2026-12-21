import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Plus, ShoppingBasket, X } from 'lucide-react';
import { useProducts, useSite } from '../api/hooks';
import { useT } from '../i18n';
import { useCart } from '../store/cart';
import Seo from '../components/ui/Seo';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import Img from '../components/ui/Img';
import { CategoryTabs } from '../components/home/ProductShowcase';
import ProductSearch, { filterProducts } from '../components/ui/ProductSearch';
import { Loading, ErrorState } from '../components/ui/States';
import QtyStepper from '../components/order/QtyStepper';
import CartPanel from '../components/order/CartPanel';

function OrderRow({ p }) {
  const { t, tx } = useT();
  const qty = useCart((s) => s.items[p._id]?.qty || 0);
  const add = useCart((s) => s.add);
  const setQty = useCart((s) => s.setQty);
  const inCart = qty > 0;
  return (
    <div
      className={`group flex items-center gap-4 rounded-2xl border bg-surface p-3 pr-4 transition-all duration-300 hover:shadow-warm ${
        inCart ? 'border-orange/50 shadow-soft' : 'border-line hover:border-orange/30'
      }`}
    >
      <Link to={`/urunler/${p.slug}`} className="relative shrink-0 overflow-hidden rounded-xl" tabIndex={-1} aria-hidden="true">
        <Img image={p.images?.[0]} thumb alt="" className="size-20 sm:size-24" imgClassName="transition-transform duration-700 group-hover:scale-110" />
        {inCart && (
          <span className="absolute top-1.5 left-1.5 grid size-6 place-items-center rounded-full bg-orange text-white shadow">
            <Check className="size-3.5" />
          </span>
        )}
      </Link>
      <div className="min-w-0 flex-1">
        <span className="block truncate text-[10px] font-bold tracking-wider text-orange uppercase">{tx(p.category?.name)}</span>
        <Link to={`/urunler/${p.slug}`} className="mt-0.5 line-clamp-1 block font-bold transition-colors hover:text-orange">
          {tx(p.name)}
        </Link>
        <span className="mt-0.5 line-clamp-1 text-xs text-muted sm:text-sm">
          {p.weight && <span className="font-semibold text-fg/70">{p.weight}</span>}
          {p.weight && tx(p.shortDescription) && ' · '}
          {tx(p.shortDescription)}
        </span>
      </div>
      <div className="shrink-0">
        {inCart ? (
          <QtyStepper value={qty} onChange={(n) => setQty(p._id, n)} />
        ) : (
          <button
            type="button"
            onClick={() => add(p)}
            className="btn-shine inline-flex items-center gap-1.5 rounded-full bg-orange px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_-10px_rgba(245,124,0,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-deep active:scale-95"
          >
            <Plus className="size-4" />
            <span className="hidden sm:inline">{t('order.add')}</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default function Order() {
  const { t } = useT();
  const { data: site } = useSite();
  const [cat, setCat] = useState('');
  const [q, setQ] = useState('');
  const [sheet, setSheet] = useState(false);
  const { data, error, isLoading } = useProducts({ category: cat });
  const items = useMemo(() => filterProducts(data?.items, q), [data, q]);
  const count = useCart((s) => Object.keys(s.items).length);
  const steps = t('order.steps');

  return (
    <>
      <Seo title={t('nav.order')} description={t('order.lead')} />
      <PageHero eyebrow={t('order.eyebrow')} title={t('order.title')} lead={t('order.lead')} image={site?.settings?.home?.qualityImage} />

      <section className="py-14 sm:py-20">
        <div className="container-z">
          {Array.isArray(steps) && (
            <Reveal>
              <ol className="mx-auto mb-12 flex max-w-3xl flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-semibold">
                {steps.map((s, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="grid size-8 place-items-center rounded-full bg-orange/10 font-display font-extrabold text-orange">{i + 1}</span>
                    {s}
                    {i < steps.length - 1 && <span className="hidden h-px w-10 bg-line sm:block" />}
                  </li>
                ))}
              </ol>
            </Reveal>
          )}

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <ProductSearch value={q} onChange={setQ} count={items.length} className="mb-6" />
              <CategoryTabs categories={site?.categories || []} value={cat} onChange={setCat} />
              {isLoading ? (
                <Loading />
              ) : error ? (
                <ErrorState />
              ) : items.length === 0 ? (
                <p className="py-20 text-center text-muted">{q ? `“${q}” ${t('product.noResults')}` : t('product.empty')}</p>
              ) : (
                <motion.div layout className="mt-8 grid gap-3 xl:grid-cols-2">
                  <AnimatePresence mode="popLayout">
                    {items.map((p, i) => (
                      <motion.div
                        key={p._id}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0, transition: { delay: Math.min(i, 10) * 0.03 } }}
                        exit={{ opacity: 0, scale: 0.97 }}
                      >
                        <OrderRow p={p} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>

            {/* Masaüstü: yapışkan sepet */}
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="card sticky top-28 p-6">
                <CartPanel />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Mobil: alt çubuk + açılır sepet */}
      <Dialog.Root open={sheet} onOpenChange={setSheet}>
        <AnimatePresence>
          {count > 0 && !sheet && (
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed inset-x-0 bottom-0 z-40 p-4 lg:hidden"
            >
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-full bg-anthracite py-3 pr-3 pl-6 text-white shadow-2xl dark:bg-surface"
                >
                  <span className="flex items-center gap-2 font-semibold">
                    <ShoppingBasket className="size-5 text-wheat" />
                    {count} {t('order.items')}
                  </span>
                  <span className="rounded-full bg-orange px-5 py-2.5 text-sm font-bold">{t('order.viewCart')}</span>
                </button>
              </Dialog.Trigger>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {sheet && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild>
                <motion.div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
              </Dialog.Overlay>
              <Dialog.Content asChild aria-describedby={undefined}>
                <motion.div
                  className="fixed inset-x-0 bottom-0 z-50 max-h-[92svh] overflow-y-auto rounded-t-[2rem] bg-bg p-6 pb-8 shadow-2xl"
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                >
                  <Dialog.Title className="sr-only">{t('order.cart')}</Dialog.Title>
                  <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-line" />
                  <Dialog.Close aria-label={t('common.close')} className="absolute top-5 right-5 grid size-9 place-items-center rounded-full hover:bg-bg-alt">
                    <X className="size-5" />
                  </Dialog.Close>
                  <CartPanel onNavigate={() => setSheet(false)} />
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </>
  );
}
