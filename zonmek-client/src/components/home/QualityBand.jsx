import { useSite } from '../../api/hooks';
import { useT } from '../../i18n';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import Icon from '../ui/Icon';
import Button from '../ui/Button';

export default function QualityBand() {
  const { data } = useSite();
  const { t, tx } = useT();
  const s = data?.settings;
  if (!s) return null;
  const steps = (s.quality?.steps || []).slice(0, 4);
  return (
    <section className="relative isolate overflow-hidden bg-anthracite py-24 text-white sm:py-32">
      <img src="/brand/amblem.webp" alt="" aria-hidden="true" className="animate-spin-slow pointer-events-none absolute top-1/2 -left-40 -z-10 w-[560px] -translate-y-1/2 opacity-[0.05]" />
      <div className="container-z grid items-center gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="eyebrow !text-wheat before:!bg-wheat">{t('home.quality')}</span>
            <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">{tx(s.home?.qualityTitle)}</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{tx(s.home?.qualityText)}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {steps.map((st, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="group flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-wheat/40 hover:bg-white/[0.07]">
                  <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-wheat/15 text-wheat transition-all duration-500 group-hover:bg-wheat group-hover:text-anthracite">
                    <Icon name={st.icon} className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">{tx(st.title)}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">{tx(st.text)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3} className="mt-10">
            <Button to="/uretim-kalite" variant="wheat" arrow>
              {t('nav.quality')}
            </Button>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="group relative">
          <Img image={s.home?.qualityImage} alt="" className="aspect-[4/5] rounded-[2rem]" imgClassName="transition-transform duration-[1.5s] group-hover:scale-105" />
          <div className="absolute inset-0 rounded-[2rem] ring-1 ring-white/10 ring-inset" />
          <div className="absolute -bottom-6 -left-6 rounded-2xl bg-orange px-6 py-5 shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
            <div className="font-display text-3xl font-extrabold">%100</div>
            <div className="text-xs font-semibold tracking-wider text-white/85 uppercase">{tx({ tr: 'Hijyen denetimi', en: 'Hygiene audited' })}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
