import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { MotionConfig } from 'framer-motion';
import PublicLayout from './components/layout/PublicLayout';
import Home from './pages/Home';
import { Loading } from './components/ui/States';

const About = lazy(() => import('./pages/About'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Quality = lazy(() => import('./pages/Quality'));
const Sectors = lazy(() => import('./pages/Sectors'));
const Quote = lazy(() => import('./pages/Quote'));
const Contact = lazy(() => import('./pages/Contact'));
const Order = lazy(() => import('./pages/Order'));
const Legal = lazy(() => import('./pages/Legal'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Yönetim paneli ayrı paket olarak yüklenir
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const Login = lazy(() => import('./admin/pages/Login'));
const Dashboard = lazy(() => import('./admin/pages/Dashboard'));
const AdminProducts = lazy(() => import('./admin/pages/Products'));
const AdminCategories = lazy(() => import('./admin/pages/Categories'));
const AdminSlides = lazy(() => import('./admin/pages/Slides'));
const AdminSectors = lazy(() => import('./admin/pages/Sectors'));
const AdminContent = lazy(() => import('./admin/pages/SiteContent'));
const AdminMessages = lazy(() => import('./admin/pages/Messages'));
const AdminUsers = lazy(() => import('./admin/pages/Users'));
const AdminAccount = lazy(() => import('./admin/pages/Account'));

const S = (el) => <Suspense fallback={<Loading className="min-h-screen" />}>{el}</Suspense>;

const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/kurumsal', element: S(<About />) },
      { path: '/urunler', element: S(<Products />) },
      { path: '/urunler/:slug', element: S(<ProductDetail />) },
      { path: '/uretim-kalite', element: S(<Quality />) },
      { path: '/hizmet-noktalari', element: S(<Sectors />) },
      { path: '/teklif-al', element: S(<Quote />) },
      { path: '/iletisim', element: S(<Contact />) },
      { path: '/siparis-ver', element: S(<Order />) },
      { path: '/kvkk', element: S(<Legal kind="kvkk" />) },
      { path: '/cerez-politikasi', element: S(<Legal kind="cookies" />) },
      { path: '*', element: S(<NotFound />) },
    ],
  },
  { path: '/yonetim/giris', element: S(<Login />) },
  {
    path: '/yonetim',
    element: S(<AdminLayout />),
    children: [
      { index: true, element: S(<Dashboard />) },
      { path: 'urunler', element: S(<AdminProducts />) },
      { path: 'kategoriler', element: S(<AdminCategories />) },
      { path: 'slider', element: S(<AdminSlides />) },
      { path: 'hizmet-noktalari', element: S(<AdminSectors />) },
      { path: 'icerik', element: S(<AdminContent />) },
      { path: 'mesajlar', element: S(<AdminMessages />) },
      { path: 'kullanicilar', element: S(<AdminUsers />) },
      { path: 'hesap', element: S(<AdminAccount />) },
    ],
  },
]);

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  );
}
