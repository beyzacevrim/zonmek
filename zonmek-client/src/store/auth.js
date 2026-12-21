import { create } from 'zustand';
import { api } from '../api/client';

export const useAuth = create((set) => ({
  user: null,
  checked: false,
  async check() {
    try {
      const { data } = await api.get('/auth/me');
      set({ user: data.user, checked: true });
    } catch {
      set({ user: null, checked: true });
    }
  },
  async login(email, password) {
    const { data } = await api.post('/auth/login', { email, password });
    set({ user: data.user, checked: true });
    return data.user;
  },
  async logout() {
    try {
      await api.post('/auth/logout');
    } finally {
      set({ user: null });
    }
  },
  clear: () => set({ user: null }),
}));
