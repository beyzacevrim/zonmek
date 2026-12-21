import { create } from 'zustand';

export const useToast = create((set) => ({
  items: [],
  push(message, type = 'success') {
    const id = Math.random().toString(36).slice(2);
    set((s) => ({ items: [...s.items, { id, message, type }] }));
    setTimeout(() => set((s) => ({ items: s.items.filter((i) => i.id !== id) })), 4000);
  },
}));
export const toast = {
  success: (m) => useToast.getState().push(m, 'success'),
  error: (m) => useToast.getState().push(m, 'error'),
};
