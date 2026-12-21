import { Link } from 'react-router';
import { ArrowUpRight, Scale } from 'lucide-react';
import { useT } from '../../i18n';
import Img from './Img';
import WarmCard from './WarmCard';

export default function ProductCard({ product }) {
  const { tx, t } = useT();
  return (
    <WarmCard className="group card h-full overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-orange/40 hover:shadow-warm">
      <Link to={`/urunler/${product.slug}`} className="flex h-full flex-col" aria-label={tx(product.name)}>
        <div className="relative">
          <Img
            image={product.images?.[0]}
            thumb
            alt={tx(product.name)}
            className="aspect-[4/3]"
            imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-110 group-hover:rotate-1"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {product.weight && (
            <span className="absolute top-2 left-2 z-[2] inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-[11px] font-bold text-anthracite shadow backdrop-blur">
              <Scale className="size-3 text-orange" /> {product.weight}
            </span>
          )}
          <span className="absolute right-3 bottom-3 z-[2] grid size-11 translate-y-3 scale-75 place-items-center rounded-full bg-orange text-white opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100">
            <ArrowUpRight className="size-5" />
          </span>
        </div>
        <div className="relative z-[2] flex flex-1 flex-col p-3 sm:p-5">
          {product.category && <span className="truncate text-[10px] font-bold tracking-wider text-orange uppercase sm:text-[11px] sm:tracking-widest">{tx(product.category.name)}</span>}
          <h3 className="mt-1 text-[15px] leading-snug font-bold sm:mt-1.5 sm:text-lg transition-colors group-hover:text-orange">{tx(product.name)}</h3>
          <p className="mt-2 hidden text-sm leading-relaxed text-muted sm:line-clamp-2">{tx(product.shortDescription)}</p>
          <span className="mt-auto pt-3 text-xs font-semibold sm:pt-4 text-fg/70 transition-colors group-hover:text-orange">{t('common.details')} →</span>
        </div>
      </Link>
    </WarmCard>
  );
}
