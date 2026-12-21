import { useEffect } from 'react';
import { useSite } from '../../api/hooks';
import { useT } from '../../i18n';

/** Sayfa başlığı ve açıklaması */
export default function Seo({ title, description }) {
  const { data } = useSite();
  const { tx } = useT();
  const base = tx(data?.settings?.seo?.title) || 'ZONMEK A.Ş. | Mayasında Emek Var';
  useEffect(() => {
    document.title = title ? `${title} | ZONMEK A.Ş.` : base;
    const desc = description || tx(data?.settings?.seo?.description);
    if (desc) document.querySelector('meta[name="description"]')?.setAttribute('content', desc.slice(0, 300));
  }, [title, description, base, data, tx]);
  return null;
}
