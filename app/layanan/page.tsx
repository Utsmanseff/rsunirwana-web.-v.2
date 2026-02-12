import type { Metadata } from 'next';
import HeroSection from '@/components/sections/layanan/HeroSection';
import LayananCard from '@/components/sections/layanan/LayananCard';
import Contact from '@/components/sections/tentang/Contact';

export const metadata: Metadata = {
  title: 'Layanan',
  description: 'Layanan kesehatan RSU Nirwana Banjarbaru dengan fasilitas modern dan tenaga medis profesional.',
  keywords: ['layanan rumah sakit', 'igd banjarbaru', 'rawat jalan', 'medical check up', 'laboratorium'],
  
  openGraph: {
    title: 'Layanan - RSU Nirwana Banjarbaru',
    description: 'Layanan kesehatan lengkap dengan fasilitas modern dan tenaga medis profesional',
    images: ['/images/layanan-og.jpg'],
  }
};

export default function LayananPage() {
  return (
    <main>
        <HeroSection />
        <LayananCard />   
        <Contact />   
    </main>
  );
}