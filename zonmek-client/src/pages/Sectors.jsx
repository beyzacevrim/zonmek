import { CheckCircle2 } from 'lucide-react';
import { useSite } from '../api/hooks';
import { useT } from '../i18n';
import Seo from '../components/ui/Seo';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import Img from '../components/ui/Img';
import Icon from '../components/ui/Icon';
import Button from '../components/ui/Button';
import CtaBand from '../components/home/CtaBand';
import { Loading } from '../components/ui/States';

export default function Sectors() {
  const { data } = useSite();
  const { t, tx } = useT();
  if (!data) return <Loading className="min-h-screen" />;
  const sectors = data.sectors || [];
  return (
    <>
      <Seo title={t('nav.sectors')} description={t('sectors.lead')} />
      <PageHero eyebrow={t('nav.sectors')} title={tx(data.settings?.home?.sectorsTitle)} lead={tx(data.settings?.home?.sectorsText) || t('sectors.lead')} image={sectors[0]?.image} />

      <div className="sticky top-[60px] z-30 border-b border-line bg-bg/85 backdrop-blur-xl">
        <nav className="container-z no-scrollbar flex gap-2 overflow-x-auto py-3" aria-label={t('nav.sectors')}>
          {sectors.map((s) => (
            <a key={s._id} href={`#${s.slug}`} className="flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold transition hover:-translate-y-0.5 hover:border-orange hover:text-orange">
              <Icon name={s.icon} className="size-4" /> {tx(s.title)}
            </a>
          ))}
        </nav>
      </div>

      <section className="py-20 sm:py-24">
        <div className="container-z space-y-24 sm:space-y-32">
          {sectors.map((s, i) => (
            <article key={s._id} id={s.slug} className="grid scroll-mt-40 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={`group relative ${i % 2 ? 'lg:order-2' : ''}`}>
                <Img image={s.image} alt={tx(s.title)} className="aspect-[5/4] rounded-[2rem] shadow-warm" imgClassName="transition-transform duration-[1.5s] group-hover:scale-105" />
                <div className={`absolute -bottom-6 grid size-20 place-items-center rounded-3xl bg-orange text-white shadow-warm transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-8deg] ${i % 2 ? '-left-4 lg:-left-6' : '-right-4 lg:-right-6'}`}>
                  <Icon name={s.icon} className="size-9" />
                </div>
              </Reveal>
              <div>
                <Reveal>
                  <span className="font-display text-6xl font-extrabold text-orange/15">{String(i + 1).padStart(2, '0')}</span>
                  <h2 className="-mt-4 text-3xl font-bold sm:text-4xl">{tx(s.title)}</h2>
                  <p className="mt-3 text-lg font-medium text-orange">{tx(s.summary)}</p>
                  <p className="mt-5 leading-relaxed text-muted">{tx(s.description)}</p>
                </Reveal>
                {s.bullets?.length > 0 && (
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {s.bullets.map((b, j) => (
                      <Reveal as="li" key={j} delay={j * 0.06} className="group flex items-center gap-3 rounded-xl bg-bg-alt px-4 py-3 text-sm font-medium transition hover:translate-x-1">
                        <CheckCircle2 className="size-5 shrink-0 text-orange" /> {tx(b)}
                      </Reveal>
                    ))}
                  </ul>
                )}
                <Reveal delay={0.2} className="mt-8">
                  <Button to="/teklif-al" variant="dark" arrow>
                    {t('common.requestQuote')}
                  </Button>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
