import { useEffect, useState } from 'react';
import { NavLink, Navigate, Outlet, useLocation, useNavigate, Link } from 'react-router';
import { LayoutDashboard, Package, Tags, Images, Building2, Settings, Inbox, Users, KeyRound, LogOut, Menu, ExternalLink, Moon, Sun } from 'lucide-react';
import useSWR from 'swr';
import { useAuth } from '../store/auth';
import { useUI } from '../store/ui';
import { fetcher } from '../api/client';
import { Toaster } from './components/ui';
import { Loading } from '../components/ui/States';

const NAV = [
  { to: '/yonetim', label: 'Genel Bakış', icon: LayoutDashboard, end: true },
  { to: '/yonetim/urunler', label: 'Ürünler', icon: Package },
  { to: '/yonetim/kategoriler', label: 'Kategoriler', icon: Tags },
  { to: '/yonetim/slider', label: 'Anasayfa Slider', icon: Images },
  { to: '/yonetim/hizmet-noktalari', label: 'Hizmet Noktaları', icon: Building2 },
  { to: '/yonetim/icerik', label: 'Site İçerikleri', icon: Settings },
  { to: '/yonetim/mesajlar', label: 'Talepler & Mesajlar', icon: Inbox, badge: true },
  { to: '/yonetim/kullanicilar', label: 'Kullanıcılar', icon: Users, admin: true },
  { to: '/yonetim/hesap', label: 'Hesabım', icon: KeyRound },
];

export default function AdminLayout() {
  const { user, checked, check, logout, clear } = useAuth();
  const toggleTheme = useUI((s) => s.toggleTheme);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { data: dash } = useSWR(user ? '/admin/dashboard' : null, fetcher, { refreshInterval: 60000 });

  useEffect(() => {
    if (!checked) check();
  }, [checked, check]);
  useEffect(() => {
    const on = () => clear();
    window.addEventListener('zonmek:unauthorized', on);
    return () => window.removeEventListener('zonmek:unauthorized', on);
  }, [clear]);
  useEffect(() => {
    document.title = 'Yönetim Paneli | ZONMEK A.Ş.';
  }, []);

  if (!checked) return <Loading className="min-h-screen" />;
  if (!user) return <Navigate to="/yonetim/giris" replace state={{ from: pathname }} />;

  const newCount = dash?.counts?.newMessages || 0;

  return (
    <div className="min-h-screen bg-bg-alt">
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-anthracite text-white/80 transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <Link to="/yonetim" className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
          <img src="/brand/logo-light.webp" alt="ZONMEK A.Ş." className="h-7" />
        </Link>
        <nav className="flex-1 space-y-0.5 overflow-y-auto p-3" aria-label="Yönetim menüsü">
          {NAV.filter((n) => !n.admin || user.role === 'admin').map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-orange text-white shadow' : 'hover:bg-white/5 hover:text-white'}`}
            >
              <n.icon className="size-[18px]" />
              <span className="flex-1">{n.label}</span>
              {n.badge && newCount > 0 && <span className="rounded-full bg-wheat px-2 py-0.5 text-[11px] font-bold text-anthracite">{newCount}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 p-3">
          <a href="/" target="_blank" rel="noopener" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-white/5 hover:text-white">
            <ExternalLink className="size-[18px]" /> Siteyi görüntüle
          </a>
          <button
            onClick={async () => {
              await logout();
              navigate('/yonetim/giris');
            }}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-white/5 hover:text-white"
          >
            <LogOut className="size-[18px]" /> Çıkış yap
          </button>
        </div>
      </aside>
      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-line bg-bg/85 px-5 py-3 backdrop-blur">
          <button className="grid size-9 place-items-center rounded-lg hover:bg-bg-alt lg:hidden" onClick={() => setOpen(true)} aria-label="Menü">
            <Menu className="size-5" />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <button onClick={toggleTheme} className="grid size-9 place-items-center rounded-lg hover:bg-bg-alt" aria-label="Tema">
              <Sun className="hidden size-[18px] dark:block" />
              <Moon className="size-[18px] dark:hidden" />
            </button>
            <div className="text-right">
              <div className="text-sm font-semibold">{user.name}</div>
              <div className="text-xs text-muted">{user.role === 'admin' ? 'Yönetici' : 'Editör'}</div>
            </div>
            <div className="grid size-9 place-items-center rounded-full bg-orange font-bold text-white">{user.name?.[0]?.toUpperCase()}</div>
          </div>
        </header>
        <main className="p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
      <Toaster />
    </div>
  );
}
