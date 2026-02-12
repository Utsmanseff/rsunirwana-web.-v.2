import type { Metadata } from 'next';
import CategoryHero from '@/components/sections/artikel/CategoryHero';
import CategoryGrid from '@/components/sections/artikel/CategoryGrid';

export const metadata: Metadata = {
  title: 'Berita',
  description: 'Informasi terkini seputar RSU Nirwana Banjarbaru dan dunia kesehatan',
  keywords: ['berita rumah sakit', 'berita kesehatan', 'info rsu nirwana'],
  
  openGraph: {
    title: 'Berita - RSU Nirwana Banjarbaru',
    description: 'Informasi terkini seputar RSU Nirwana dan dunia kesehatan',
    images: ['/images/artikel-berita-og.jpg'],
  }
};

export default function ArtikelBeritaPage() {
  return (
    <main>
      <CategoryHero category="berita" />
      <CategoryGrid category="berita" />
    </main>
  );
}