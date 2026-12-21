import { useT } from '../../i18n';

export function Loading({ className = 'py-24' }) {
  const { t } = useT();
  return (
    <div className={`flex flex-col items-center justify-center gap-4 ${className}`} role="status">
      <img src="/brand/amblem.webp" alt="" className="size-14 animate-spin [animation-duration:2s]" />
      <span className="text-sm text-muted">{t('common.loading')}</span>
    </div>
  );
}

export function ErrorState() {
  const { t } = useT();
  return <div className="py-24 text-center text-muted">{t('common.error')}</div>;
}
