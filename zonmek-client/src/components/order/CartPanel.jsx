import { useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBasket, Trash2, Phone, Send } from 'lucide-react';
import { useT } from '../../i18n';
import { useSite } from '../../api/hooks';
import { useCart } from '../../store/cart';
import QtyStepper from './QtyStepper';

/** WhatsApp için hazır sipariş mesajı (ürün adları Türkçe; mesaj firmaya gider) */
export function buildOrderMessage(items, { name, note }, t) {
  const lines = items.map((it, i) => `${i + 1}) ${it.name.tr || it.name.en}${it.weight ? ` (${it.weight})` : ''} — ${it.qty} ${t('order.unit')}`);
  const extra = [];
  if (name.trim()) extra.push(`${t('order.msgName')}: ${name.trim()}`);
  if (note.trim()) extra.push(`${t('order.msgNote')}: ${note.trim()}`);
  return [t('order.greeting'), '', ...lines, ...(extra.length ? ['', ...extra] : [])].join('\n');
}

export default function CartPanel({ onNavigate }) {
  const { t, tx } = useT();
  const { data } = useSite();
  const map = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const [name, setName] = useState('');
  const [note, setNote] = useState('');

  const items = Object.values(map);
  const c = data?.settings?.contact || {};
  const wa = (c.whatsapp || '').replace(/\D/g, '');
  const phone = c.phone;

  const send = () => {
    if (!wa || !items.length) return;
    const text = buildOrderMessage(items, { name, note }, t);
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2.5 text-xl font-bold">
          <ShoppingBasket className="size-6 text-orange" /> {t('order.cart')}
          {items.length > 0 && <span className="rounded-full bg-orange px-2 py-0.5 text-xs font-bold text-white">{items.length}</span>}
        </h2>
        {items.length > 0 && (
          <button type="button" onClick={clear} className="text-xs font-semibold text-muted transition hover:text-red-600">
            {t('order.clear')}
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="my-8 grid place-items-center rounded-2xl border-2 border-dashed border-line px-6 py-10 text-center">
          <ShoppingBasket className="size-10 text-sand" />
          <p className="mt-3 text-sm text-muted">{t('order.empty')}</p>
        </div>
      ) : (
        <ul className="-mx-1 mt-5 max-h-[46vh] space-y-2 overflow-y-auto px-1 lg:max-h-[40vh]">
          <AnimatePresence initial={false}>
            {items.map((it) => (
              <motion.li
                key={it.id}
                layout
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16, height: 0, marginTop: 0 }}
                className="flex items-center gap-3 rounded-2xl bg-bg-alt p-2.5"
              >
                {it.image ? (
                  <img src={it.image} alt="" className="size-12 shrink-0 rounded-xl object-cover" loading="lazy" />
                ) : (
                  <span className="size-12 shrink-0 rounded-xl bg-cream" />
                )}
                <div className="min-w-0 flex-1">
                  <Link to={`/urunler/${it.slug}`} onClick={onNavigate} className="line-clamp-1 text-sm font-semibold hover:text-orange">
                    {tx(it.name)}
                  </Link>
                  {it.weight && <span className="text-xs text-muted">{it.weight}</span>}
                </div>
                <QtyStepper size="sm" value={it.qty} onChange={(n) => setQty(it.id, n)} />
                <button type="button" onClick={() => remove(it.id)} aria-label={t('order.remove')} className="grid size-8 place-items-center rounded-full text-muted transition hover:bg-red-500/10 hover:text-red-600">
                  <Trash2 className="size-4" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <div className="mt-5 space-y-3">
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('order.name')} maxLength={120} aria-label={t('order.name')} />
        <textarea className="input resize-none" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t('order.note')} maxLength={500} aria-label={t('order.note')} />
      </div>

      <div className="mt-5">
        {wa ? (
          <button
            type="button"
            onClick={send}
            disabled={!items.length}
            className="btn-shine group flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] py-4 font-bold text-white shadow-[0_12px_30px_-10px_rgba(37,211,102,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1ebe5b] disabled:pointer-events-none disabled:opacity-50"
          >
            <Send className="size-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
            {t('order.continue')}
          </button>
        ) : (
          <div className="rounded-2xl border border-orange/30 bg-orange/5 p-4 text-sm">
            <p className="text-muted">{t('order.noWhatsapp')}</p>
            {phone && (
              <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="mt-2 inline-flex items-center gap-2 font-bold text-orange hover:underline">
                <Phone className="size-4" /> {phone}
              </a>
            )}
          </div>
        )}
        <p className="mt-3 text-center text-xs text-muted">{t('order.hint')}</p>
      </div>
    </div>
  );
}
