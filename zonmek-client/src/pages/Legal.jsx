import { useSite } from '../api/hooks';
import { useT } from '../i18n';
import Seo from '../components/ui/Seo';
import PageHero from '../components/ui/PageHero';
import Paragraphs from '../components/ui/Paragraphs';

export default function Legal({ kind }) {
  const { data } = useSite();
  const { t, tx } = useT();
  const title = kind === 'kvkk' ? t('footer.kvkk') : t('footer.cookies');
  return (
    <>
      <Seo title={title} />
      <PageHero eyebrow={t('footer.corporate')} title={title} />
      <section className="py-20">
        <div className="container-z max-w-3xl space-y-4 leading-relaxed text-fg/85">
          <Paragraphs text={tx(data?.settings?.legal?.[kind === 'kvkk' ? 'kvkk' : 'cookies'])} />
        </div>
      </section>
    </>
  );
}
