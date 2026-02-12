import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface CategoryHeroProps {
  category: 'kesehatan' | 'promo' | 'berita';
}

export default function CategoryHero({ category }: CategoryHeroProps) {
  const categoryData = {
    kesehatan: {
      title: 'Artikel Kesehatan',
      subtitle: 'Tips dan informasi kesehatan terpercaya dari dokter spesialis kami',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&q=80',
      gradient: 'from-green-900/95 via-green-800/85 to-green-700/70',
    },
    promo: {
      title: 'Promo & Paket',
      subtitle: 'Penawaran menarik dan paket hemat untuk layanan kesehatan Anda',
      image: 'https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=1920&q=80',
      gradient: 'from-blue-900/95 via-blue-800/85 to-blue-700/70',
    },
    berita: {
      title: 'Berita',
      subtitle: 'Informasi terkini seputar RSU Nirwana dan dunia kesehatan',
      image: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=1920&q=80',
      gradient: 'from-orange-900/95 via-orange-800/85 to-orange-700/70',
    },
  };

  const data = categoryData[category];

  return (
    <section className="relative h-125 flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${data.image})`,
        }}
      >
        <div className={`absolute inset-0 bg-linear-to-r ${data.gradient}`}></div>
      </div>

      <div className="relative container mx-auto px-4">
        <div className="max-w-3xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/80 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Beranda
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/artikel" className="hover:text-white transition-colors">
              Artikel
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white font-semibold">{data.title}</span>
          </nav>

          {/* Title */}
          <h1 className="text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
            {data.title}
          </h1>

          {/* Subtitle */}
          <p className="text-xl lg:text-2xl text-white/95 font-semibold leading-relaxed">
            {data.subtitle}
          </p>

          <div className="mt-8 h-1 w-24 bg-white/50 rounded-full"></div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-16 text-white" viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 48H1440V0C1440 0 1080 48 720 48C360 48 0 0 0 0V48Z" fill="currentColor"/>
        </svg>
      </div>
    </section>
  );
}