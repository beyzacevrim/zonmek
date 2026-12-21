import { useSite } from '../../api/hooks';
import { useT } from '../../i18n';
import Counter from '../ui/Counter';
import Reveal from '../ui/Reveal';

export default function StatsBand() {
  const { data } = useSite();
  const { tx } = useT();
  const stats = data?.settings?.stats || [];
  if (!stats.length) return null;
  return (
    <section className="relative z-10 -mt-1">
      <div className="container-z">
        <div className="grid grid-cols-2 overflow-hidden rounded-3xl bg-gradient-to-br from-orange to-orange-deep text-white shadow-warm lg:grid-cols-4">
          {stats.map((st, i) => (
            <Reveal key={i} delay={i * 0.08} className="group relative p-7 text-center transition-colors duration-300 hover:bg-white/10 sm:p-9">
              {i > 0 && <span className="absolute top-1/4 left-0 hidden h-1/2 w-px bg-white/25 lg:block" />}
              <div className="font-display text-4xl font-extrabold transition-transform duration-300 group-hover:scale-110 sm:text-5xl">
                <Counter value={st.value} prefix={st.prefix} suffix={st.suffix} />
              </div>
              <div className="mt-2 text-sm font-medium text-white/85">{tx(st.label)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
