import { useT } from '../i18n';
import Seo from '../components/ui/Seo';
import Button from '../components/ui/Button';

export default function NotFound() {
  const { t } = useT();
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-24 text-center">
      <Seo title="404" />
      <img src="/brand/amblem.webp" alt="" className="size-28 animate-spin-slow opacity-90" />
      <h1 className="mt-8 font-display text-7xl font-extrabold text-orange">404</h1>
      <p className="mt-4 text-lg text-muted">{t('common.notFound')}</p>
      <Button to="/" className="mt-8" arrow>
        {t('common.goHome')}
      </Button>
    </section>
  );
}
