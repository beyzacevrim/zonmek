import { Eye, Target } from 'lucide-react';
import { useSite } from '../api/hooks';
import { useT } from '../i18n';
import Seo from '../components/ui/Seo';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import Img from '../components/ui/Img';
import Paragraphs from '../components/ui/Paragraphs';
import StatsBand from '../components/home/StatsBand';
import ValuesGrid from '../components/home/ValuesGrid';
import Roadmap from '../components/home/Roadmap';
import CtaBand from '../components/home/CtaBand';
import WarmCard from '../components/ui/WarmCard';
import { Loading } from '../components/ui/States';

export default function About() {
  const { data } = useSite();
  const { t, tx } = useT();
  const a = data?.settings?.about;
  if (!a) return <Loading className="min-h-screen" />;
  return (
    <>
      <Seo title={t('nav.about')} description={tx(a.lead)} />
      <PageHero eyebrow={t('nav.about')} title={tx(a.title)} lead={tx(a.lead)} image={a.image} />
      <section className="py-24 sm:py-32">
        <div className="container-z grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="sticky top-28">
              <span className="eyebrow">{t('about.story')}</span>
              <Img image={a.image} alt="" className="mt-6 aspect-[4/5] rounded-[2rem] shadow-warm" />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal className="space-y-6 text-lg leading-relaxed text-muted first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-none first-letter:font-extrabold first-letter:text-orange">
              <Paragraphs text={tx(a.story)} />
            </Reveal>
            <div className="mt-14 grid gap-5 sm:grid-cols-2">
              {[
                [Eye, t('about.vision'), a.vision],
                [Target, t('about.mission'), a.mission],
              ].map(([I, title, text], i) => (
                <Reveal key={title} delay={i * 0.1}>
                  <WarmCard className="group card h-full p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-warm">
                    <div className="relative z-[2]">
                      <div className="grid size-12 place-items-center rounded-xl bg-orange text-white transition-transform duration-500 group-hover:rotate-[-8deg]">
                        <I className="size-6" />
                      </div>
                      <h3 className="mt-5 text-xl font-bold">{title}</h3>
                      <p className="mt-3 leading-relaxed text-muted">{tx(text)}</p>
                    </div>
                  </WarmCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <StatsBand />
      <ValuesGrid />
      <Roadmap />
      <CtaBand />
    </>
  );
}
