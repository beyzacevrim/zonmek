import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const MAX_QTY = 9999;
const clamp = (n) => Math.max(0, Math.min(MAX_QTY, Math.floor(Number(n) || 0)));

/**
 * Sipariş sepeti (localStorage'da saklanır).
 * Ürünün yalnızca gösterim için gereken özeti tutulur; fiyat yoktur, sipariş WhatsApp'tan iletilir.
 */
export const useCart = create(
  persist(
    (set) => ({
      items: {}, // { [productId]: { id, slug, name, weight, image, qty } }
      add: (p, qty = 1) =>
        set((s) => {
          const cur = s.items[p._id];
          const next = clamp((cur?.qty || 0) + qty);
          return {
            items: {
              ...s.items,
              [p._id]: {
                id: p._id,
                slug: p.slug,
                name: p.name,
                weight: p.weight || '',
                image: p.images?.[0]?.thumbUrl || p.images?.[0]?.url || '',
                qty: next,
              },
            },
          };
        }),
      setQty: (id, qty) =>
        set((s) => {
          const n = clamp(qty);
          const { [id]: cur, ...rest } = s.items;
          if (!cur) return s;
          return { items: n ? { ...rest, [id]: { ...cur, qty: n } } : rest };
        }),
      remove: (id) =>
        set((s) => {
          const { [id]: _removed, ...rest } = s.items;
          return { items: rest };
        }),
      clear: () => set({ items: {} }),
    }),
    { name: 'zonmek-cart', version: 1 }
  )
);

/** Sepetteki farklı ürün sayısı */
export const useCartCount = () => useCart((s) => Object.keys(s.items).length);
