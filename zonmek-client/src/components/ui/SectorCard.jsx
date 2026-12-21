import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { useT } from '../../i18n';
import Img from './Img';
import Icon from './Icon';

export default function SectorCard({ sector }) {
  const { tx } = useT();
  return (
    <Link to={`/hizmet-noktalari#${sector.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-anthracite text-white shadow-soft sm:aspect-[3/4]">
      <Img image={sector.image} thumb alt="" className="absolute inset-0" imgClassName="transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/5 transition-all duration-500 group-hover:from-crust/95 group-hover:via-black/50" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <div className="grid size-12 place-items-center rounded-2xl bg-orange shadow-lg transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-8deg]">
          <Icon name={sector.icon} className="size-6" />
        </div>
        <h3 className="mt-4 text-xl leading-snug font-bold">{tx(sector.title)}</h3>
        <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr]">
          <p className="overflow-hidden text-sm leading-relaxed text-white/80">
            <span className="block pt-2">{tx(sector.summary)}</span>
          </p>
        </div>
        <ArrowRight className="mt-3 size-5 text-wheat transition-transform duration-300 group-hover:translate-x-2" />
      </div>
    </Link>
  );
}
