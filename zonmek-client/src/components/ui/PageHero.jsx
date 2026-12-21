import { motion } from 'framer-motion';
import Img from './Img';

/** İç sayfa başlık alanı */
export default function PageHero({ eyebrow, title, lead, image }) {
  return (
    <section className="relative isolate overflow-hidden bg-crust pt-36 pb-20 text-white sm:pt-44 sm:pb-28">
      {image && <Img image={image} className="absolute inset-0 -z-10 opacity-60" priority />}
      {/* Sıcak, okunaklı perde: soldan koyu kahve, sağa doğru turuncuya açılır */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-crust via-crust/80 to-orange-deep/45" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-crust/70 via-transparent to-black/25" />
      <div className="absolute -top-32 left-1/3 -z-10 size-[520px] rounded-full bg-orange/25 blur-[120px]" />
      <img src="/brand/amblem.webp" alt="" aria-hidden="true" className="animate-spin-slow pointer-events-none absolute -right-24 -bottom-24 -z-10 w-[420px] opacity-[0.07]" />
      <div className="container-z">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="max-w-3xl">
          {eyebrow && <span className="eyebrow !text-wheat before:!bg-wheat">{eyebrow}</span>}
          <h1 className="mt-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">{title}</h1>
          {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{lead}</p>}
        </motion.div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-orange via-wheat to-orange" />
    </section>
  );
}
