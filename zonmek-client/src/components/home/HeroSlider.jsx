import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { useSlides } from '../../api/hooks';
import { useT } from '../../i18n';
import Button from '../ui/Button';

const DURATION = 7000;

export default function HeroSlider() {
  const { data } = useSlides();
  const { t, tx } = useT();
  const slides = data?.items || [];
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const go = useCallback(
    (next, d) => {
      if (!count) return;
      setDir(d ?? (next > index ? 1 : -1));
      setIndex(((next % count) + count) % count);
    },
    [count, index]
  );

  useEffect(() => {
    if (paused || count < 2) return;
    const id = setTimeout(() => go(index + 1, 1), DURATION);
    return () => clearTimeout(id);
  }, [index, paused, count, go]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(index + 1, 1);
      if (e.key === 'ArrowLeft') go(index - 1, -1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, go]);

  const s = slides[index];

  return (
    <section
      className="relative isolate h-[100svh] min-h-[620px] overflow-hidden bg-anthracite text-white"
      aria-roledescription="carousel"
      aria-label="ZONMEK"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence initial={false} custom={dir}>
        {s && (
          <motion.div
            key={s._id}
            className="absolute inset-0 -z-10"
            custom={dir}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
            drag={count > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(e, info) => {
              if (info.offset.x < -80) go(index + 1, 1);
              else if (info.offset.x > 80) go(index - 1, -1);
            }}
          >
            <img
              src={s.image.url}
              srcSet={s.image.thumbUrl ? `${s.image.thumbUrl} 720w, ${s.image.url} ${s.image.width || 1920}w` : undefined}
              sizes="100vw"
              alt={tx(s.image.alt) || tx(s.title)}
              className="h-full w-full object-cover"
              style={{ animation: `ken-burns ${DURATION + 1500}ms ease-out forwards` }}
              fetchPriority={index === 0 ? 'high' : undefined}
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
          </motion.div>
        )}
      </AnimatePresence>

      {!s && <div className="absolute inset-0 -z-10 bg-gradient-to-br from-anthracite to-crust" />}

      <div className="container-z flex h-full items-center">
        <AnimatePresence mode="wait">
          {s && (
            <motion.div key={s._id} className="max-w-4xl pt-16" initial="hidden" animate="show" exit="exit" aria-live="polite">
              {tx(s.eyebrow) && (
                <motion.span
                  variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { delay: 0.2 } }, exit: { opacity: 0 } }}
                  className="eyebrow !text-wheat before:!bg-wheat"
                >
                  {tx(s.eyebrow)}
                </motion.span>
              )}
              <h1 className="mt-5 text-[2.6rem] leading-[1.06] font-semibold sm:text-6xl lg:text-[4.75rem]">
                {tx(s.title)
                  .split(' ')
                  .map((w, i, words) => (
                    <motion.span
                      key={i}
                      className={`mr-[0.22em] inline-block ${i === words.length - 1 && words.length > 1 ? 'font-medium text-wheat italic' : ''}`}
                      variants={{
                        hidden: { opacity: 0, y: 40, rotate: 2 },
                        show: {
                          opacity: 1,
                          y: 0,
                          rotate: 0,
                          transition: { delay: 0.3 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                        },
                        exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
                      }}
                    >
                      {w}
                    </motion.span>
                  ))}
              </h1>
              {tx(s.subtitle) && (
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0, transition: { delay: 0.7, duration: 0.6 } },
                    exit: { opacity: 0 },
                  }}
                  className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl"
                >
                  {tx(s.subtitle)}
                </motion.p>
              )}
              <motion.div
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { delay: 0.9 } }, exit: { opacity: 0 } }}
                className="mt-9 flex flex-wrap gap-3"
              >
                {tx(s.buttonText) && s.buttonLink && (
                  <Button
                    to={s.buttonLink.startsWith('/') ? s.buttonLink : undefined}
                    href={s.buttonLink.startsWith('/') ? undefined : s.buttonLink}
                    arrow
                  >
                    {tx(s.buttonText)}
                  </Button>
                )}
                {s.buttonLink !== '/teklif-al' && (
                  <Button to="/teklif-al" variant="ghostLight">
                    {t('nav.quote')}
                  </Button>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-8 z-10">
          <div className="container-z flex items-end justify-between gap-6">
            <div className="flex flex-1 items-center gap-3">
              <span className="font-display text-sm font-bold tabular-nums">{String(index + 1).padStart(2, '0')}</span>
              <div className="flex max-w-md flex-1 gap-2">
                {slides.map((sl, i) => (
                  <button
                    key={sl._id}
                    onClick={() => go(i)}
                    aria-label={`${t('common.slide')} ${i + 1}`}
                    aria-current={i === index}
                    className="group relative h-6 flex-1"
                  >
                    <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/25 transition-all group-hover:h-[5px]">
                      {i === index && (
                        <span
                          key={`${index}-${paused}`}
                          className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-orange to-wheat"
                          style={{
                            animation: paused ? 'none' : `progress ${DURATION}ms linear forwards`,
                            transform: paused ? 'scaleX(1)' : undefined,
                          }}
                        />
                      )}
                      {i < index && <span className="absolute inset-0 rounded-full bg-white/70" />}
                    </span>
                  </button>
                ))}
              </div>
              <span className="font-display text-sm font-bold text-white/50 tabular-nums">{String(count).padStart(2, '0')}</span>
            </div>
            <div className="hidden gap-2 sm:flex">
              <button
                onClick={() => go(index - 1, -1)}
                aria-label={t('common.prev')}
                className="grid size-12 place-items-center rounded-full border border-white/30 backdrop-blur transition hover:scale-110 hover:border-orange hover:bg-orange"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                onClick={() => go(index + 1, 1)}
                aria-label={t('common.next')}
                className="grid size-12 place-items-center rounded-full border border-white/30 backdrop-blur transition hover:scale-110 hover:border-orange hover:bg-orange"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>
      )}
      <a
        href="#intro"
        aria-label="Aşağı kaydır"
        className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 animate-bounce text-white/60 hover:text-white md:block"
      >
        <ChevronDown className="size-6" />
      </a>
    </section>
  );
}
