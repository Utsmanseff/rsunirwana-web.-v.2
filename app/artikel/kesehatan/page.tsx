import type { Metadata } from 'next';
import CategoryHero from '@/components/sections/artikel/CategoryHero';
import CategoryGrid from '@/components/sections/artikel/CategoryGrid';

export const metadata: Metadata = {
  title: 'Artikel Kesehatan',
  description: 'Tips dan informasi kesehatan terpercaya dari dokter spesialis RSU Nirwana Banjarbaru',
  keywords: ['artikel kesehatan', 'tips kesehatan', 'informasi medis', 'kesehatan'],
  
  openGraph: {
    title: 'Artikel Kesehatan - RSU Nirwana Banjarbaru',
    description: 'Tips dan informasi kesehatan terpercaya dari dokter spesialis',
    images: ['/images/artikel-kesehatan-og.jpg'],
  }
};

export default function ArtikelKesehatanPage() {
  return (
    <main>
      <CategoryHero category="kesehatan" />
      <CategoryGrid category="kesehatan" />
    </main>
  );
}