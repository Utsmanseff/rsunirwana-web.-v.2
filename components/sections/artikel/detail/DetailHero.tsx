import Link from 'next/link';
import { ChevronRight, Calendar, Clock, User, Tag } from 'lucide-react';

interface DetailHeroProps {
  category: 'kesehatan' | 'promo' | 'berita';
  title: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export default function DetailHero({ category, title, author, date, readTime, image }: DetailHeroProps) {
  const categoryData = {
    kesehatan: {
      label: 'Artikel Kesehatan',
      color: 'bg-green-100 text-green-700',
      gradient: 'from-green-900/90 to-green-700/70',
    },
    promo: {
      label: 'Promo & Paket',
      color: 'bg-blue-100 text-blue-700',
      gradient: 'from-blue-900/90 to-blue-700/70',
    },
    berita: {
      label: 'Berita',
      color: 'bg-orange-100 text-orange-700',
      gradient: 'from-orange-900/90 to-orange-700/70',
    },
  };

  const data = categoryData[category];

  return (
    <section className="relative min-h-125 flex items-end pb-35 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${image})`,
        }}
      >
        <div className={`absolute inset-0 bg-linear-to-t ${data.gradient}`}></div>
      </div>

      <div className="relative container mx-auto px-4">
        <div className="max-w-4xl">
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
            <Link href={`/artikel/${category}`} className="hover:text-white transition-colors">
              {data.label}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white font-semibold line-clamp-1">Detail</span>
          </nav>

          {/* Category Badge */}
          <div className="mb-6">
            <span className={`inline-flex items-center gap-2 px-4 py-2 ${data.color} rounded-full text-sm font-bold shadow-lg`}>
              <Tag className="h-4 w-4" />
              {data.label}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
            {title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 text-white/90">
            <div className="flex items-center gap-2">
              <User className="h-5 w-5" />
              <span className="font-semibold">{author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <span>{date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span>{readTime}</span>
            </div>
          </div>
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