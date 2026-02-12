'use client';

import { useState } from 'react';
import type { Metadata } from 'next';
import ArtikelHero from '@/components/sections/artikel/ArtikelHero';
import ArtikelTabs from '@/components/sections/artikel/ArtikelTabs';
import ArtikelGrid from '@/components/sections/artikel/ArtikelGrid';

// Metadata static (karena ini client component, metadata perlu di parent ataugunakan generateMetadata)
// export const metadata: Metadata = {
//   title: 'Artikel & Informasi',
//   description: 'Artikel kesehatan, promo menarik, dan berita terkini dari RSU Nirwana Banjarbaru',
// };

export default function ArtikelPage() {
  const [activeCategory, setActiveCategory] = useState('semua');

  return (
    <main>
      <ArtikelHero />
      <ArtikelTabs 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory} 
      />
      <ArtikelGrid activeCategory={activeCategory} />
    </main>
  );
}