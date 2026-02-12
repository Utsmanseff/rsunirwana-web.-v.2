'use client';

import Link from 'next/link';
import { TrendingUp, Calendar, Clock, ArrowRight } from 'lucide-react';

interface PopularArticle {
  id: number;
  title: string;
  slug: string;
  category: 'kesehatan' | 'promo' | 'berita';
  image: string;
  date: string;
  readTime: string;
  views?: number;
}

interface PopularArticlesProps {
  currentSlug?: string;
}

export default function PopularArticles({ currentSlug }: PopularArticlesProps) {
  // Data artikel populer - bisa diganti dengan fetch dari API
  const popularArticles: PopularArticle[] = [
    {
      id: 1,
      title: 'Tips Menjaga Kesehatan Jantung di Usia Produktif',
      slug: 'tips-kesehatan-jantung',
      category: 'kesehatan',
      image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=400&q=80',
      date: '15 Jan 2025',
      readTime: '5 menit',
      views: 2450,
    },
    {
      id: 4,
      title: 'Pentingnya Vaksinasi Anak untuk Kesehatan Optimal',
      slug: 'pentingnya-vaksinasi-anak',
      category: 'kesehatan',
      image: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=400&q=80',
      date: '5 Jan 2025',
      readTime: '6 menit',
      views: 1890,
    },
    {
      id: 7,
      title: 'Mengenal Diabetes: Penyebab, Gejala dan Pencegahan',
      slug: 'mengenal-diabetes',
      category: 'kesehatan',
      image: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?w=400&q=80',
      date: '28 Des 2024',
      readTime: '7 menit',
      views: 1650,
    },
    {
      id: 2,
      title: 'Promo Medical Check Up Januari 2025 - Diskon 30%',
      slug: 'promo-mcu-januari-2025',
      category: 'promo',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&q=80',
      date: '10 Jan 2025',
      readTime: '3 menit',
      views: 3200,
    },
    {
      id: 6,
      title: 'Grand Opening Poliklinik Jantung dengan Fasilitas Baru',
      slug: 'grand-opening-poli-jantung',
      category: 'berita',
      image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=400&q=80',
      date: '1 Jan 2025',
      readTime: '5 menit',
      views: 1420,
    },
  ];

  // Filter artikel yang sedang dibuka
  const filteredArticles = popularArticles
    .filter(article => article.slug !== currentSlug)
    .slice(0, 5);

  const categoryColors: { [key: string]: string } = {
    kesehatan: 'text-red-600',
    promo: 'text-orange-600',
    berita: 'text-blue-600',
  };

  return (
    <aside className="lg:col-span-4">
      <div className="sticky top-24">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-5 w-5 text-success-600" />
            <h3 className="text-xl font-bold text-gray-900">
              Artikel Populer
            </h3>
          </div>
          <p className="text-sm text-gray-600">
            Artikel paling banyak dibaca minggu ini
          </p>
        </div>

        {/* Popular Articles List */}
        <div className="space-y-4">
          {filteredArticles.map((article, index) => (
            <Link
              key={article.id}
              href={`/artikel/${article.category}/${article.slug}`}
              className="group block"
              style={{
                animation: `slideInRight 0.4s ease-out ${index * 0.1}s both`,
              }}
            >
              <article className="bg-white rounded-xl p-4 border-2 border-gray-100 hover:border-success-300 transition-all duration-300 hover:shadow-lg">
                <div className="flex gap-4">
                  {/* Thumbnail */}
                  <div className="relative shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-gray-100">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    {/* Ranking Badge */}
                    <div className="absolute top-1 left-1 bg-success-600 text-white text-xs font-bold rounded-md px-1.5 py-0.5">
                      #{index + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-success-700 transition-colors line-clamp-2 mb-2 leading-snug">
                      {article.title}
                    </h4>
                    
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {article.date}
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {article.readTime}
                      </span>
                    </div>

                    {/* Views Count (optional) */}
                    {article.views && (
                      <div className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                        <TrendingUp className="h-3 w-3" />
                        <span>{article.views.toLocaleString()} views</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Hover Arrow */}
                <div className="mt-2 flex items-center gap-1 text-success-600 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Baca artikel</span>
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* View All Link */}
        <div className="mt-6">
          <Link
            href="/artikel"
            className="block w-full text-center px-6 py-3 bg-gray-50 hover:bg-success-50 border-2 border-gray-200 hover:border-success-300 rounded-xl font-semibold text-gray-700 hover:text-success-700 transition-all"
          >
            Lihat Semua Artikel
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </aside>
  );
}