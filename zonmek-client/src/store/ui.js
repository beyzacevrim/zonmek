import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/** Dil ve tema tercihi (localStorage'da saklanır) */
export const useUI = create(
  persist(
    (set, get) => ({
      lang: 'tr',
      theme: null, // null: sistem tercihi
      setLang: (lang) => {
        document.documentElement.lang = lang;
        set({ lang });
      },
      toggleTheme: () => {
        const dark = !document.documentElement.classList.contains('dark');
        document.documentElement.classList.toggle('dark', dark);
        set({ theme: dark ? 'dark' : 'light' });
      },
      isDark: () => get().theme === 'dark',
    }),
    { name: 'zonmek-ui', partialize: (s) => ({ lang: s.lang, theme: s.theme }) }
  )
);
