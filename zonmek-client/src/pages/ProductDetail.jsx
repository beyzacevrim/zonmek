import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Scale, Wheat, AlertTriangle, CalendarClock, Package, ShoppingBasket, Check } from 'lucide-react';
import { useCart } from '../store/cart';
import QtyStepper from '../components/order/QtyStepper';
import { useProduct } from '../api/hooks';
import { useT } from '../i18n';
import Seo from '../components/ui/Seo';
import Img from '../components/ui/Img';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import Paragraphs from '../components/ui/Paragraphs';
import ProductCard from '../components/ui/ProductCard';
import { Loading } from '../components/ui/States';
import NotFound from './NotFound';

function AddToCart({ product }) {
  const { t } = useT();
  const qty = useCart((s) => s.items[product._id]?.qty || 0);
  const add = useCart((s) => s.add);
  const setQty = useCart((s) => s.setQty);
  if (!qty)
    return (
      <Button onClick={() => add(product)}>
        <ShoppingBasket className="size-4" /> {t('product.addToCart')}
      </Button>
    );
  return (
    <div className="flex flex-wrap items-center gap-3">
      <QtyStepper value={qty} onChange={(n) => setQty(product._id, n)} />
      <Link to="/siparis-ver" className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange hover:underline">
        <Check className="size-4" /> {t('order.added')} · {t('order.viewCart')} →
      </Link>
    </div>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const { data, error, isLoading } = useProduct(slug);
  const { t, tx } = useT();
  const [active, setActive] = useState(0);

  if (isLoading) return <Loading className="min-h-screen" />;
  if (error || !data) return <NotFound />;
  const p = data.item;
  const img = p.images?.[active] || p.images?.[0];

  const specs = [
    [Scale, t('product.weight'), p.weight],
    [Wheat, t('product.ingredients'), tx(p.ingredients)],
    [AlertTriangle, t('product.allergens'), tx(p.allergens)],
    [CalendarClock, t('product.shelfLife'), tx(p.shelfLife)],
    [Package, t('product.packaging'), tx(p.packaging)],
  ].filter(([, , v]) => v);

  return (
    <>
      <Seo title={tx(p.name)} description={tx(p.shortDescription)} />
      <div className="h-24 bg-linear-to-r from-crust via-crust to-orange-deep" />
      <section className="py-14 sm:py-20">
        <div className="container-z">
          <Link to="/urunler" className="group inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-orange">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> {t('common.backToProducts')}
          </Link>
          <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="group relative overflow-hidden rounded-[2rem] shadow-warm">
                <AnimatePresence mode="wait">
                  <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                    <Img image={img} alt={tx(p.name)} className="aspect-square" priority imgClassName="transition-transform duration-[1.5s] group-hover:scale-110" />
                  </motion.div>
                </AnimatePresence>
              </div>
              {p.images?.length > 1 && (
                <div className="mt-4 flex gap-3">
                  {p.images.map((im, i) => (
                    <button key={im.key || i} onClick={() => setActive(i)} aria-label={`${i + 1}`} className={`overflow-hidden rounded-xl ring-2 transition ${i === active ? 'ring-orange' : 'ring-transparent opacity-70 hover:opacity-100'}`}>
                      <Img image={im} thumb className="size-20" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div>
              <Reveal>
                {p.category && (
                  <Link to={`/urunler?kategori=${p.category.slug}`} className="eyebrow hover:opacity-80">
                    {tx(p.category.name)}
                  </Link>
                )}
                <h1 className="mt-4 text-4xl leading-tight font-extrabold sm:text-5xl">{tx(p.name)}</h1>
                <p className="mt-5 text-xl leading-relaxed text-muted">{tx(p.shortDescription)}</p>
              </Reveal>
              <Reveal delay={0.1} className="mt-6 space-y-4 leading-relaxed text-fg/85">
                <Paragraphs text={tx(p.description)} />
              </Reveal>
              {specs.length > 0 && (
                <Reveal delay={0.2} className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
                  {specs.map(([I, label, value]) => (
                    <div key={label} className="flex gap-4 p-4 transition-colors hover:bg-bg-alt">
                      <I className="mt-0.5 size-5 shrink-0 text-orange" />
                      <div className="grid flex-1 gap-1 sm:grid-cols-[140px_1fr]">
                        <span className="text-sm font-bold">{label}</span>
                        <span className="text-sm text-muted">{value}</span>
                      </div>
                    </div>
                  ))}
                </Reveal>
              )}
              <Reveal delay={0.3} className="mt-8 flex flex-wrap items-center gap-3">
                <AddToCart product={p} />
                <Button to={`/teklif-al?urun=${encodeURIComponent(tx(p.name))}`} variant="outline" arrow>
                  {t('product.askQuote')}
                </Button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
      {data.related?.length > 0 && (
        <section className="bg-bg-alt py-20">
          <div className="container-z">
            <h2 className="text-2xl font-bold">{t('product.related')}</h2>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {data.related.map((r) => (
                <ProductCard key={r._id} product={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
