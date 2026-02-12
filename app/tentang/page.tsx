import type { Metadata } from 'next';
import HeroSection from '@/components/sections/tentang/HeroSection';
import ProfileSingkat from '@/components/sections/tentang/ProfileSingkat';
import VisiMisi from '@/components/sections/tentang/VisiMisi';
import CoreValues from '@/components/sections/tentang/CoreValues';
import Sertifikasi from '@/components/sections/tentang/Sertifikasi';
import Contact from '@/components/sections/tentang/Contact';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description: 'Mengenal RSU Nirwana Banjarbaru - Rumah sakit dengan komitmen melayani pasien adalah ibadah bagi kami. 20+ tahun berpengalaman melayani masyarakat Kalimantan Selatan.',
  keywords: ['tentang rsu nirwana', 'profil rumah sakit', 'visi misi', 'akreditasi rumah sakit'],
  
  openGraph: {
    title: 'Tentang Kami - RSU Nirwana Banjarbaru',
    description: 'Mengenal RSU Nirwana Banjarbaru - Melayani Pasien Adalah Ibadah Bagi Kami',
    images: ['/images/og-image.png'],
  }
};

export default function TentangPage() {  

  return (
    <>
    <StructuredData />
    <main>
      <HeroSection />
      <ProfileSingkat />
      <VisiMisi />
      <CoreValues />   
      <Sertifikasi />   
      <Contact />
    </main>
    </>
  );
}