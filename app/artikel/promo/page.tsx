import type { Metadata } from 'next';
import CategoryHero from '@/components/sections/artikel/CategoryHero';
import CategoryGrid from '@/components/sections/artikel/CategoryGrid';

export const metadata: Metadata = {
  title: 'Promo & Paket',
  description: 'Penawaran menarik dan paket hemat untuk layanan kesehatan di RSU Nirwana Banjarbaru',
  keywords: ['promo rumah sakit', 'paket kesehatan', 'diskon mcu', 'promo persalinan'],
  
  openGraph: {
    title: 'Promo & Paket - RSU Nirwana Banjarbaru',
    description: 'Penawaran menarik dan paket hemat untuk layanan kesehatan',
    images: ['/images/artikel-promo-og.jpg'],
  }
};

export default function ArtikelPromoPage() {
  return (
    <main>
      <CategoryHero category="promo" />
      <CategoryGrid category="promo" />
    </main>
  );
}