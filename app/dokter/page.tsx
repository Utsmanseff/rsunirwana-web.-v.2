import type { Metadata } from 'next';
import HeroSection from '@/components/sections/dokter/HeroSection';
import DoctorsGridSection from '@/components/sections/dokter/DoctorsGridSection';
import Contact from '@/components/sections/tentang/Contact';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'Dokter Kami',
  description: 'Mengenal Dokter RSU Nirwana Banjarbaru - Dokter spesialis berpengalaman dan terpercaya dalam melayani pasien.',
  keywords: ['dokter rsu nirwana', 'dokter rumah sakit', 'dokter', 'spesialis rumah sakit'],
  
  openGraph: {
    title: 'Dokter Kami - RSU Nirwana Banjarbaru',
    description: 'Mengenal Dokter RSU Nirwana Banjarbaru - Dokter berpengalaman dan terpercaya dalam melayani pasien.',
    images: ['/images/og-image.png'],
  }
};

export default function DokterPage() {  
  return (
    <>
    <StructuredData />
    <main>
      <HeroSection />
      <DoctorsGridSection />
      <Contact />
    </main>
    </>
  );
}