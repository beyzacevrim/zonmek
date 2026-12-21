import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { useSite } from '../api/hooks';
import { useT } from '../i18n';
import Seo from '../components/ui/Seo';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import Img from '../components/ui/Img';
import SectionHeading from '../components/ui/SectionHeading';
import CtaBand from '../components/home/CtaBand';
import ValuesGrid from '../components/home/ValuesGrid';
import { Loading } from '../components/ui/States';
import ProcessTimeline from '../components/quality/ProcessTimeline';

export default function Quality() {
  const { data } = useSite();
  const { t, tx } = useT();
  const q = data?.settings?.quality;
  if (!q) return <Loading className="min-h-screen" />;
  return (
    <>
      <Seo title={t('nav.quality')} description={tx(q.lead)} />
      <PageHero eyebrow={t('nav.quality')} title={tx(q.title)} lead={tx(q.lead)} image={q.image} />

      <section className="py-24 sm:py-32">
        <div className="container-z">
          <SectionHeading eyebrow={t('quality.process')} title={tx(data.settings.home?.qualityTitle)} text={tx(data.settings.home?.qualityText)} align="center" />
          <ProcessTimeline steps={q.steps || []} />
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-bg-alt py-24 sm:py-32">
        <div className="bg-grain absolute inset-0 -z-10 opacity-70" />
        <div className="container-z grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="group relative lg:col-span-5">
            <div className="absolute -inset-4 -z-10 rotate-[-3deg] rounded-[2.5rem] bg-linear-to-br from-wheat/60 to-orange/40 transition-transform duration-700 group-hover:rotate-[-1deg]" />
            <Img image={data.settings.home?.qualityImage || q.image} alt="" className="aspect-[4/5] rounded-[2rem] shadow-warm" imgClassName="transition-transform duration-[1.5s] group-hover:scale-105" />
            <div className="absolute -right-4 -bottom-6 flex items-center gap-3 rounded-2xl bg-surface px-5 py-4 shadow-warm transition-transform duration-500 group-hover:-translate-y-2 sm:-right-8">
              <span className="grid size-11 place-items-center rounded-full bg-orange text-white">
                <ShieldCheck className="size-6" />
              </span>
              <span>
                <span className="block font-display text-2xl leading-none font-extrabold">%100</span>
                <span className="text-xs font-semibold text-muted">{tx({ tr: 'Hijyen denetimli', en: 'Hygiene audited' })}</span>
              </span>
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">{t('quality.standards')}</span>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">{tx({ tr: 'Her adımda ölçülen, kayıt altına alınan güven', en: 'Trust measured and recorded at every step' })}</h2>
            </Reveal>
            <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
              {(q.standards || []).map((s, i) => (
                <Reveal as="li" key={i} delay={(i % 6) * 0.05}>
                  <div className="group flex items-start gap-4 border-b border-line py-4 transition-colors duration-300 hover:border-orange">
                    <span className="relative mt-0.5 grid size-7 shrink-0 place-items-center">
                      <span className="absolute inset-0 rounded-full bg-orange/15 transition-transform duration-500 group-hover:scale-150 group-hover:opacity-0" />
                      <CheckCircle2 className="relative size-6 text-orange transition-transform duration-300 group-hover:scale-110" />
                    </span>
                    <span className="font-medium transition-transform duration-300 group-hover:translate-x-1">{tx(s)}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <ValuesGrid />
      <CtaBand />
    </>
  );
}
