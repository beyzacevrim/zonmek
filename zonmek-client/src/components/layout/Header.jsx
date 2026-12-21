import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Moon, Sun, Phone, LogIn, ShoppingBasket } from 'lucide-react';
import { useT } from '../../i18n';
import { useUI } from '../../store/ui';
import { useSite } from '../../api/hooks';
import Button from '../ui/Button';
import { useCartCount } from '../../store/cart';

export const NAV = [
  { to: '/', key: 'home' },
  { to: '/kurumsal', key: 'about' },
  { to: '/urunler', key: 'products' },
  { to: '/uretim-kalite', key: 'quality' },
  { to: '/hizmet-noktalari', key: 'sectors' },
  { to: '/iletisim', key: 'contact' },
];

function LangSwitch({ light }) {
  const { lang, setLang } = useUI();
  return (
    <div className={`inline-flex rounded-full p-0.5 text-xs font-bold ${light ? 'bg-white/15' : 'bg-bg-alt'}`} role="group" aria-label="Dil / Language">
      {['tr', 'en'].map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 uppercase transition-all duration-300 ${lang === l ? 'bg-orange text-white shadow' : light ? 'text-white/80 hover:text-white' : 'text-muted hover:text-fg'}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function OrderButton({ light }) {
  const { t } = useT();
  const count = useCartCount();
  return (
    <NavLink
      to="/siparis-ver"
      aria-label={t('nav.order')}
      className={({ isActive }) =>
        `group relative inline-flex items-center gap-2 rounded-full border-2 px-3 py-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 xl:px-5 ${
          light
            ? 'border-white/50 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-anthracite'
            : `border-orange text-orange hover:bg-orange hover:text-white ${isActive ? 'bg-orange !text-white' : ''}`
        }`
      }
    >
      <ShoppingBasket className="size-[18px] transition-transform duration-300 group-hover:-rotate-12" />
      <span className="hidden xl:inline">{t('nav.order')}</span>
      {count > 0 && (
        <span className="absolute -top-2 -right-2 grid min-w-5 place-items-center rounded-full bg-wheat px-1 text-[11px] leading-5 font-extrabold text-anthracite shadow ring-2 ring-white/80">
          {count}
        </span>
      )}
    </NavLink>
  );
}

function ThemeToggle({ light }) {
  const toggle = useUI((s) => s.toggleTheme);
  const { t } = useT();
  return (
    <button
      onClick={toggle}
      aria-label={t('common.theme')}
      className={`grid size-9 place-items-center rounded-full transition-all duration-300 hover:rotate-12 ${light ? 'text-white hover:bg-white/15' : 'text-fg hover:bg-bg-alt'}`}
    >
      <Sun className="hidden size-[18px] dark:block" />
      <Moon className="size-[18px] dark:hidden" />
    </button>
  );
}

export default function Header() {
  const { t } = useT();
  const { data } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const light = !scrolled; // koyu hero üzerinde şeffaf başlık
  const phone = data?.settings?.contact?.phone;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-line bg-bg/85 py-2.5 shadow-soft backdrop-blur-xl' : 'bg-gradient-to-b from-black/50 to-transparent py-5'
      }`}
    >
      <div className="container-z flex items-center gap-6">
        <Link to="/" className="shrink-0 transition-transform duration-300 hover:scale-[1.03]" aria-label="ZONMEK A.Ş. anasayfa">
          <img src="/brand/logo-light.webp" alt="ZONMEK A.Ş." className={`h-9 w-auto sm:h-10 ${light ? 'block' : 'hidden dark:block'}`} />
          <img src="/brand/logo.webp" alt="ZONMEK A.Ş." className={`h-9 w-auto sm:h-10 ${light ? 'hidden' : 'block dark:hidden'}`} />
        </Link>

        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Ana menü">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) =>
                `link-underline px-3 py-1.5 text-[0.82rem] font-semibold tracking-wide transition-colors ${isActive ? 'active' : ''} ${
                  light ? 'text-white/90 hover:text-white' : 'text-fg/80 hover:text-fg'
                } ${isActive && !light ? '!text-orange' : ''}`
              }
            >
              {t(`nav.${n.key}`)}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-4">
          <div className="hidden sm:block">
            <LangSwitch light={light} />
          </div>
          <ThemeToggle light={light} />
          <Link
            to="/yonetim/giris"
            rel="nofollow"
            aria-label={t('footer.admin')}
            title={t('footer.admin')}
            className={`hidden size-9 place-items-center rounded-full transition-all duration-300 hover:scale-110 sm:grid ${light ? 'text-white hover:bg-white/15' : 'text-fg hover:bg-bg-alt hover:text-orange'}`}
          >
            <LogIn className="size-[18px]" />
          </Link>
          <div className="hidden md:block">
            <OrderButton light={light} />
          </div>
          <div className="hidden md:block">
            <Button to="/teklif-al" className="!px-5 !py-2.5">
              {t('nav.quote')}
            </Button>
          </div>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button aria-label={t('common.menu')} className={`grid size-10 place-items-center rounded-full lg:hidden ${light ? 'text-white hover:bg-white/15' : 'text-fg hover:bg-bg-alt'}`}>
                <Menu className="size-6" />
              </button>
            </Dialog.Trigger>
            <AnimatePresence>
              {open && (
                <Dialog.Portal forceMount>
                  <Dialog.Overlay asChild>
                    <motion.div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
                  </Dialog.Overlay>
                  <Dialog.Content asChild aria-describedby={undefined}>
                    <motion.div
                      className="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col bg-bg p-6 shadow-2xl"
                      initial={{ x: '100%' }}
                      animate={{ x: 0 }}
                      exit={{ x: '100%' }}
                      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                    >
                      <div className="flex items-center justify-between">
                        <Dialog.Title className="sr-only">{t('common.menu')}</Dialog.Title>
                        <img src="/brand/logo.webp" alt="ZONMEK A.Ş." className="h-8 dark:hidden" />
                        <img src="/brand/logo-light.webp" alt="ZONMEK A.Ş." className="hidden h-8 dark:block" />
                        <Dialog.Close aria-label={t('common.close')} className="grid size-10 place-items-center rounded-full hover:bg-bg-alt">
                          <X className="size-6" />
                        </Dialog.Close>
                      </div>
                      <nav className="mt-10 flex flex-col gap-1" aria-label="Mobil menü">
                        {NAV.map((n, i) => (
                          <motion.div key={n.to} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                            <NavLink
                              to={n.to}
                              end={n.to === '/'}
                              onClick={() => setOpen(false)}
                              className={({ isActive }) =>
                                `block rounded-xl px-4 py-3 font-display text-lg font-semibold transition ${isActive ? 'bg-orange/10 text-orange' : 'hover:bg-bg-alt'}`
                              }
                            >
                              {t(`nav.${n.key}`)}
                            </NavLink>
                          </motion.div>
                        ))}
                      </nav>
                      <div className="mt-auto space-y-4">
                        <LangSwitch />
                        <Button to="/siparis-ver" variant="outline" className="w-full !border-orange !text-orange hover:!bg-orange hover:!text-white" onClick={() => setOpen(false)}>
                          <ShoppingBasket className="size-4" /> {t('nav.order')}
                        </Button>
                        <Button to="/teklif-al" className="w-full" arrow onClick={() => setOpen(false)}>
                          {t('nav.quote')}
                        </Button>
                        <Link
                          to="/yonetim/giris"
                          rel="nofollow"
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-center gap-2 text-sm font-semibold text-muted transition hover:text-orange"
                        >
                          <LogIn className="size-4" /> {t('footer.admin')}
                        </Link>
                        {phone && (
                          <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="flex items-center justify-center gap-2 text-sm font-semibold text-muted">
                            <Phone className="size-4" /> {phone}
                          </a>
                        )}
                      </div>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              )}
            </AnimatePresence>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
