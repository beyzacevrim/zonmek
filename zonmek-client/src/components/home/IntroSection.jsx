import { useSite } from '../../api/hooks';
import { useT } from '../../i18n';
import Reveal from '../ui/Reveal';
import Img from '../ui/Img';
import Button from '../ui/Button';
import Paragraphs from '../ui/Paragraphs';

export default function IntroSection() {
  const { data } = useSite();
  const { t, tx } = useT();
  const s = data?.settings;
  if (!s) return null;
  return (
    <section id="intro" className="bg-grain relative overflow-hidden py-24 sm:py-32">
      <div className="container-z grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="group relative">
            <Img image={s.about?.image} alt="" className="aspect-[4/5] rounded-[2rem] shadow-warm sm:aspect-[5/5]" imgClassName="transition-transform duration-[1.5s] group-hover:scale-105" />
            <div className="absolute -right-4 -bottom-8 w-56 rounded-3xl bg-anthracite p-6 text-white shadow-warm transition-transform duration-500 group-hover:-translate-y-2 sm:-right-10">
              <img src="/brand/amblem.webp" alt="" className="size-12" />
              <p className="mt-3 font-script text-3xl leading-none text-wheat">Mayasında Emek Var.</p>
            </div>
            <div className="absolute -top-6 -left-6 -z-10 size-40 rounded-full bg-wheat/40 blur-2xl" />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <span className="eyebrow">{tx(s.home?.introEyebrow)}</span>
            <h2 className="mt-4 text-3xl leading-tight font-bold sm:text-4xl lg:text-[2.75rem]">{tx(s.home?.introTitle)}</h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            <Paragraphs text={tx(s.home?.introText)} />
          </Reveal>
          <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
            <Button to="/kurumsal" arrow>
              {t('nav.about')}
            </Button>
            <Button to="/uretim-kalite" variant="outline">
              {t('nav.quality')}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
