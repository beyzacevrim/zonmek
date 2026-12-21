import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useT } from '../../i18n';
import Icon from '../ui/Icon';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Üretim adımları: ortada (mobilde solda) kaydırdıkça dolan bir hat,
 * adımlar hattın iki yanına sırayla yerleşir; görünür olunca düğüm yanar.
 */
export default function ProcessTimeline({ steps = [] }) {
  const { tx } = useT();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  if (!steps.length) return null;

  return (
    <div ref={ref} className="relative mx-auto mt-20 max-w-5xl overflow-x-clip">
      {/* Hat */}
      <div className="absolute top-0 bottom-0 left-7 w-0.5 -translate-x-1/2 rounded-full bg-line lg:left-1/2" aria-hidden="true" />
      <motion.div
        style={{ scaleY: fill }}
        className="absolute top-0 bottom-0 left-7 w-0.5 origin-top -translate-x-1/2 rounded-full bg-linear-to-b from-wheat via-orange to-orange-deep shadow-[0_0_18px_rgba(245,124,0,0.6)] lg:left-1/2"
        aria-hidden="true"
      />

      <ol className="relative space-y-14 lg:space-y-6">
        {steps.map((s, i) => {
          const right = i % 2 === 1;
          const num = String(i + 1).padStart(2, '0');
          return (
            <motion.li
              key={i}
              initial="off"
              whileInView="on"
              viewport={{ once: false, margin: '-45% 0px -45% 0px' }}
              className="group relative grid items-center pl-20 lg:grid-cols-2 lg:gap-24 lg:pl-0"
            >
              {/* Düğüm */}
              <motion.span
                variants={{
                  off: { scale: 0.85, backgroundColor: 'var(--surface)', color: 'var(--z-orange)' },
                  on: { scale: 1, backgroundColor: 'var(--z-orange)', color: '#fff' },
                }}
                transition={{ duration: 0.5, ease: EASE }}
                className="absolute top-1/2 left-7 z-10 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-orange shadow-warm lg:left-1/2"
              >
                <Icon name={s.icon} className="size-6" />
              </motion.span>

              {/* İçerik */}
              <motion.div
                initial={{ opacity: 0, x: right ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease: EASE }}
                className={`relative py-2 ${right ? 'lg:col-start-2' : 'lg:text-right'}`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-10 font-display text-[6.5rem] leading-none font-extrabold text-orange/[0.08] transition-all duration-700 select-none group-hover:-translate-y-2 group-hover:text-orange/20 ${
                    right ? '-left-2' : 'right-0 lg:-right-2'
                  }`}
                >
                  {num}
                </span>
                <span className="relative text-xs font-bold tracking-[0.25em] text-orange uppercase">{num}</span>
                <h3 className="relative mt-2 text-2xl font-bold transition-colors duration-300 group-hover:text-orange sm:text-3xl">{tx(s.title)}</h3>
                <p className={`relative mt-3 max-w-md leading-relaxed text-muted ${right ? '' : 'lg:ml-auto'}`}>{tx(s.text)}</p>
                <span
                  className={`relative mt-5 block h-0.5 w-12 rounded-full bg-wheat transition-all duration-500 group-hover:w-28 group-hover:bg-orange ${right ? '' : 'lg:ml-auto'}`}
                />
              </motion.div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
