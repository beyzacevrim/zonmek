import Seo from '../components/ui/Seo';
import HeroSlider from '../components/home/HeroSlider';
import StatsBand from '../components/home/StatsBand';
import IntroSection from '../components/home/IntroSection';
import ValuesGrid from '../components/home/ValuesGrid';
import ProductShowcase from '../components/home/ProductShowcase';
import QualityBand from '../components/home/QualityBand';
import SectorsGrid from '../components/home/SectorsGrid';
import Roadmap from '../components/home/Roadmap';
import CtaBand from '../components/home/CtaBand';

export default function Home() {
  return (
    <>
      <Seo />
      <HeroSlider />
      <IntroSection />
      <StatsBand />
      <ValuesGrid />
      <ProductShowcase />
      <QualityBand />
      <SectorsGrid />
      <Roadmap />
      <CtaBand />
    </>
  );
}
