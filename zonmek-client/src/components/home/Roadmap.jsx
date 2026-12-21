import { MapPin } from 'lucide-react';
import { useSite } from '../../api/hooks';
import { useT } from '../../i18n';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

export default function Roadmap() {
  const { data } = useSite();
  const { t, tx } = useT();
  const items = data?.settings?.milestones || [];
  if (!items.length) return null;
  return (
    <section className="bg-grain bg-bg-alt py-24 sm:py-32">
      <div className="container-z">
        <SectionHeading eyebrow={t('home.roadmap')} title={t('home.roadmapTitle')} align="center" />
        <div className="relative mt-16 grid gap-8 md:grid-cols-3">
          <div className="absolute top-8 right-[16%] left-[16%] hidden h-0.5 bg-[repeating-linear-gradient(90deg,var(--z-orange)_0_10px,transparent_10px_18px)] md:block" />
          {items.map((m, i) => (
            <Reveal key={i} delay={i * 0.15} className="group relative text-center">
              <div className="relative mx-auto grid size-16 place-items-center">
                {m.status === 'active' && <span className="absolute inset-0 animate-ping rounded-full bg-orange/30" />}
                <span
                  className={`relative grid size-16 place-items-center rounded-full border-4 border-bg-alt shadow-warm transition-transform duration-500 group-hover:scale-110 ${
                    m.status === 'next' ? 'bg-surface text-orange' : 'bg-orange text-white'
                  }`}
                >
                  <MapPin className="size-7" />
                </span>
              </div>
              <div className="card mt-6 p-7 transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-warm">
                <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold tracking-widest uppercase ${m.status === 'next' ? 'bg-bg-alt text-muted' : 'bg-orange/10 text-orange'}`}>
                  {tx(m.phase)} · {t(`home.status.${m.status}`)}
                </span>
                <h3 className="mt-4 text-2xl font-bold">{tx(m.title)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{tx(m.text)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
