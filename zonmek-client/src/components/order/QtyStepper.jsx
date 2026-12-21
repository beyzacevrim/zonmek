import { Minus, Plus } from 'lucide-react';
import { useT } from '../../i18n';

/** − [adet] + kontrolü. Adet 0'a inerse ürün sepetten çıkar. */
export default function QtyStepper({ value, onChange, size = 'md' }) {
  const { t } = useT();
  const btn = size === 'sm' ? 'size-8' : 'size-10';
  return (
    <div className="inline-flex items-center rounded-full border border-line bg-surface p-0.5 shadow-soft">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        aria-label={t('order.decrease')}
        className={`grid ${btn} place-items-center rounded-full text-fg transition hover:bg-orange/10 hover:text-orange active:scale-90`}
      >
        <Minus className="size-4" />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        max={9999}
        value={value}
        aria-label={t('order.qty')}
        onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))}
        onFocus={(e) => e.target.select()}
        className={`${size === 'sm' ? 'w-10 text-sm' : 'w-12'} bg-transparent text-center font-bold tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
      />
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        aria-label={t('order.increase')}
        className={`grid ${btn} place-items-center rounded-full bg-orange text-white transition hover:bg-orange-deep active:scale-90`}
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
