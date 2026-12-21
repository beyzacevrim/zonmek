import { useSite } from '../../api/hooks';
import { useT } from '../../i18n';
import SectionHeading from '../ui/SectionHeading';
import SectorCard from '../ui/SectorCard';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';

export default function SectorsGrid() {
  const { data } = useSite();
  const { t, tx } = useT();
  const sectors = data?.sectors || [];
  if (!sectors.length) return null;
  return (
    <section className="py-24 sm:py-32">
      <div className="container-z">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={t('home.sectors')} title={tx(data.settings?.home?.sectorsTitle)} text={tx(data.settings?.home?.sectorsText)} />
          <Reveal>
            <Button to="/hizmet-noktalari" variant="outline" arrow>
              {t('nav.sectors')}
            </Button>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((s, i) => (
            <Reveal key={s._id} delay={(i % 3) * 0.08}>
              <SectorCard sector={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
