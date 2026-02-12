'use client';

import Link from 'next/link';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';

interface Article {
  id: number;
  title: string;
  slug: string;
  category: 'kesehatan' | 'promo' | 'berita';
  excerpt: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
}

interface DetailRelatedProps {
  currentCategory: 'kesehatan' | 'promo' | 'berita';
  currentSlug: string;
}

export default function DetailRelated({ currentCategory, currentSlug }: DetailRelatedProps) {
  const allArticles: Article[] = [
    {
      id: 1,
      title: 'Tips Menjaga Kesehatan Jantung di Usia Produktif',
      slug: 'tips-kesehatan-jantung',
      category: 'kesehatan',
      excerpt: 'Penyakit jantung menjadi salah satu penyebab kematian tertinggi. Pelajari cara menjaga kesehatan jantung sejak dini.',
      image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=800&q=80',
      author: 'dr. Dewi Lestari, Sp.JP',
      date: '15 Jan 2025',
      readTime: '5 menit',
    },
    {
      id: 4,
      title: 'Pentingnya Vaksinasi Anak untuk Kesehatan Optimal',
      slug: 'pentingnya-vaksinasi-anak',
      category: 'kesehatan',
      excerpt: 'Vaksinasi adalah salah satu cara terbaik melindungi anak dari berbagai penyakit berbahaya.',
      image: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&q=80',
      author: 'dr. Siti Aminah, Sp.A',
      date: '5 Jan 2025',
      readTime: '6 menit',
    },
    {
      id: 7,
      title: 'Mengenal Diabetes: Penyebab, Gejala dan Pencegahan',
      slug: 'mengenal-diabetes',
      category: 'kesehatan',
      excerpt: 'Diabetes adalah penyakit kronis yang memerlukan penanganan serius. Kenali gejala awal dan cara mencegahnya.',
      image: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?w=800&q=80',
      author: 'dr. Ahmad Fauzi, Sp.PD',
      date: '28 Des 2024',
      readTime: '7 menit',
    },
    {
      id: 2,
      title: 'Promo Medical Check Up Januari 2025 - Diskon 30%',
      slug: 'promo-mcu-januari-2025',
      category: 'promo',
      excerpt: 'Dapatkan diskon hingga 30% untuk paket Medical Check Up di bulan Januari.',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80',
      author: 'Tim Marketing RSU Nirwana',
      date: '10 Jan 2025',
      readTime: '3 menit',
    },
    {
      id: 5,
      title: 'Paket Persalinan Normal & Caesar Hemat 20%',
      slug: 'paket-persalinan-hemat',
      category: 'promo',
      excerpt: 'Sambut kelahiran buah hati dengan tenang. Paket persalinan lengkap dengan fasilitas modern.',
      image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&q=80',
      author: 'Tim Marketing RSU Nirwana',
      date: '3 Jan 2025',
      readTime: '4 menit',
    },
    {
      id: 3,
      title: 'RSU Nirwana Raih Akreditasi KARS Paripurna',
      slug: 'akreditasi-kars-paripurna',
      category: 'berita',
      excerpt: 'RSU Nirwana Banjarbaru berhasil meraih akreditasi KARS Paripurna.',
      image: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=800&q=80',
      author: 'Humas RSU Nirwana',
      date: '8 Jan 2025',
      readTime: '4 menit',
    },
  ];

  const relatedArticles = allArticles
    .filter((article) => article.category === currentCategory && article.slug !== currentSlug)
    .slice(0, 3);

  const categoryColors: { [key: string]: string } = {
    kesehatan: 'bg-red-100 text-red-700 border-red-200',
    promo: 'bg-orange-100 text-orange-700 border-orange-200',
    berita: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  const categoryLabels: { [key: string]: string } = {
    kesehatan: 'Kesehatan',
    promo: 'Promo',
    berita: 'Berita',
  };

  if (relatedArticles.length === 0) return null;

  return (
    <section className="py-16 bg-linear-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="mb-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-success-100 text-success-700 rounded-full text-sm font-bold mb-4">
              📚 Bacaan Lainnya
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-3">
              Artikel Terkait
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Baca juga artikel lainnya seputar {categoryLabels[currentCategory].toLowerCase()} yang mungkin Anda minati
            </p>
          </div>

          {/* Related Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {relatedArticles.map((article, index) => (
              <Link
                key={article.id}
                href={`/artikel/${article.category}/${article.slug}`}
                className="group"
                style={{
                  animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
                }}
              >
                <article className="h-full bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 group-hover:border-success-300 group-hover:-translate-y-2">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 ${categoryColors[article.category]} rounded-full text-xs font-bold shadow-lg border`}>
                        <Tag className="h-3 w-3" />
                        {categoryLabels[article.category]}
                      </span>
                    </div>

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    {/* Meta */}
                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {article.date}
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {article.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-success-700 transition-colors line-clamp-2 leading-snug">
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-sm text-gray-600 line-clamp-2 mb-4 leading-relaxed">
                      {article.excerpt}
                    </p>

                    {/* Author */}
                    <div className="pt-3 border-t border-gray-100 mb-3">
                      <p className="text-xs text-gray-600 font-medium">
                        {article.author}
                      </p>
                    </div>

                    {/* Read More */}
                    <div className="flex items-center gap-2 text-success-600 font-bold text-sm group-hover:gap-3 transition-all">
                      <span>Baca Artikel</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center">
            <Link
              href={`/artikel/${currentCategory}`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-gray-50 border-2 border-gray-200 hover:border-success-300 rounded-xl font-bold text-gray-700 hover:text-success-700 shadow-md hover:shadow-lg transition-all hover:scale-105"
            >
              Lihat Semua Artikel {categoryLabels[currentCategory]}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}