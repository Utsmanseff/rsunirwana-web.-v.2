import HeroSlider from '@/components/sections/beranda/HeroSlider';
import ShortcutCTA from '@/components/sections/beranda/ShortcutCTA';
import CenterOfExcellence from '@/components/sections/beranda/CenterOfExcellence';
import FindDoctor from '@/components/sections/beranda/FindDoctor';
import Testimonials from '@/components/sections/beranda/Testimonials';
import HealthArticles from '@/components/sections/beranda/HealthArticles';
import Partners from '@/components/sections/beranda/Partners';
import Contact from '@/components/sections/tentang/Contact';
import StructuredData from '@/components/StructuredData';

export default function Home() {
  return (
    <>
      <StructuredData />
      <main>
        <HeroSlider />
        <ShortcutCTA />
        <CenterOfExcellence />
        <FindDoctor />
        <Testimonials />
        <HealthArticles />
        <Partners />
        <Contact />
      </main>
    </>
  );
}