import { useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { useSite } from '../../api/hooks';
import { useT } from '../../i18n';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Icon from '../ui/Icon';
import Img from '../ui/Img';

const AUTOPLAY_MS = 4500;
const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

/**
 * Değerlerimiz: masaüstünde üzerine gelinen panel genişleyip açılır,
 * mobilde akordeon gibi davranır. Görünür alandayken kendiliğinden döner.
 */
export default function ValuesGrid() {
  const { data } = useSite();
  const { t, tx } = useT();
  const reduce = useReducedMotion();
  const wrapRef = useRef(null);
  const inView = useInView(wrapRef, { margin: '-120px' });
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);

  const values = data?.settings?.values || [];
  if (!values.length) return null;

  const autoplay = !reduce;
  const running = autoplay && inView && !hovering;
  const next = () => setActive((a) => (a + 1) % values.length);

  return (
    <section className="py-24 sm:py-32">
      <div className="container-z">
        <SectionHeading eyebrow={t('home.values')} title={t('home.valuesTitle')} align="center" />

        <Reveal className="mt-16">
          <div
            ref={wrapRef}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            className="flex flex-col gap-3 lg:h-[460px] lg:flex-row"
          >
            {values.map((v, i) => {
              const on = i === active;
              const title = tx(v.title);
              const num = String(i + 1).padStart(2, '0');
              const hasImg = !!v.image?.url;
              // Görselli panellerde yazı her zaman açık renk
              const light = on || hasImg;
              return (
                <button
                  key={i}
                  type="button"
                  aria-expanded={on}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`group relative isolate overflow-hidden rounded-3xl border text-left transition-[flex-grow,border-color,box-shadow,transform] duration-700 ${EASE} lg:min-w-0 lg:basis-0 ${
                    on ? 'border-orange/60 shadow-warm lg:grow-[4]' : 'border-line hover:border-orange/40 lg:grow lg:hover:-translate-y-1'
                  } ${light ? 'text-white' : 'text-fg'} ${hasImg ? 'min-h-24' : ''}
                  }`}
                >
                  {/* Zeminler */}
                  <span className="absolute inset-0 -z-20 bg-surface" />
                  {hasImg ? (
                    <>
                      <Img
                        image={v.image}
                        alt=""
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="absolute inset-0 -z-20"
                        imgClassName={`transition-[transform,filter] duration-[1.6s] ${EASE} ${
                          on ? 'scale-105 saturate-100' : 'scale-110 saturate-[0.35] group-hover:scale-100 group-hover:saturate-75'
                        }`}
                      />
                      {/* Kapalıyken koyu perde, açıkken alttan sıcak geçiş */}
                      <span
                        className={`absolute inset-0 -z-10 bg-anthracite/70 transition-opacity duration-700 ${on ? 'opacity-0' : 'opacity-100 group-hover:opacity-60'}`}
                      />
                      <span
                        className={`absolute inset-0 -z-10 bg-linear-to-t from-crust via-orange-deep/75 to-orange/10 transition-opacity duration-700 ${on ? 'opacity-100' : 'opacity-0'}`}
                      />
                    </>
                  ) : (
                    <>
                      <span
                        className={`absolute inset-0 -z-10 bg-linear-to-br from-orange via-orange to-crust transition-opacity duration-700 ${on ? 'opacity-100' : 'opacity-0'}`}
                      />
                      <span className={`bg-grain absolute inset-0 -z-10 transition-opacity duration-700 ${on ? 'opacity-30' : 'opacity-60'}`} />
                    </>
                  )}
                  {!hasImg && (
                    <Icon
                      name={v.icon}
                      strokeWidth={1.2}
                      className={`pointer-events-none absolute -right-10 -bottom-10 -z-10 size-44 text-white transition-all duration-1000 ${EASE} lg:size-72 ${
                        on ? 'scale-100 -rotate-12 opacity-15' : 'scale-75 rotate-12 opacity-0'
                      }`}
                    />
                  )}

                  <div className="relative flex h-full flex-col p-6 lg:p-7">
                    {/* Üst satır: ikon + numara (mobilde başlık da burada) */}
                    <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-3">
                      <span
                        className={`grid size-14 shrink-0 place-items-center rounded-2xl transition-all duration-500 ${
                          on
                            ? 'rotate-[-8deg] bg-white/20 text-white ring-1 ring-white/30 backdrop-blur-sm'
                            : hasImg
                              ? 'bg-white/15 text-white ring-1 ring-white/20 backdrop-blur-sm group-hover:scale-110 group-hover:bg-orange group-hover:ring-orange'
                              : 'bg-orange/10 text-orange group-hover:scale-110 group-hover:bg-orange group-hover:text-white'
                        }`}
                      >
                        <Icon name={v.icon} className="size-7" />
                      </span>
                      <h3 className="flex-1 text-lg font-bold lg:hidden">{title}</h3>
                      <span
                        className={`font-display text-sm font-bold tracking-[0.2em] transition-colors duration-500 ${light ? 'text-white/80' : 'text-muted'}`}
                      >
                        {num}
                      </span>
                    </div>

                    {/* Masaüstü kapalı hal: dikey başlık */}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-7 left-1/2 hidden -translate-x-1/2 rotate-180 font-display text-lg font-bold whitespace-nowrap [writing-mode:vertical-rl] transition-all duration-500 lg:block ${
                        on ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100 delay-300'
                      }`}
                    >
                      {title}
                    </span>

                    {/* Açık hal içeriği */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-500 lg:mt-auto ${
                        on ? 'grid-rows-[1fr] opacity-100 lg:delay-200' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className={`pt-4 transition-transform duration-700 ${EASE} lg:w-[22rem] lg:pt-0 ${
                            on ? 'translate-y-0 lg:delay-200' : 'translate-y-6'
                          }`}
                        >
                          <h3 className="hidden text-3xl leading-tight font-extrabold lg:block">{title}</h3>
                          <p className="leading-relaxed text-white/85 lg:mt-3 lg:text-lg">{tx(v.text)}</p>
                          <span
                            className={`mt-5 block h-0.5 rounded-full bg-wheat transition-all delay-300 duration-700 ${on ? 'w-24' : 'w-0'}`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Otomatik geçiş göstergesi (yalnızca masaüstü) */}
                  {on && autoplay && (
                    <span className="absolute inset-x-0 bottom-0 hidden h-1 bg-white/15 lg:block">
                      <span
                        key={active}
                        onAnimationEnd={next}
                        className="block h-full origin-left bg-wheat"
                        style={{
                          animation: `progress ${AUTOPLAY_MS}ms linear forwards`,
                          animationPlayState: running ? 'running' : 'paused',
                        }}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
