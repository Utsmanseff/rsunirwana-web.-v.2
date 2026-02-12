'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight, Calendar, Clock, ArrowRight, Tag } from 'lucide-react';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  slug: string;
}

export default function HealthArticles() {
  // Data dummy artikel
  const articles: Article[] = [
    {
      id: 1,
      title: 'Tips Menjaga Kesehatan Jantung di Usia Produktif',
      excerpt: 'Penyakit jantung menjadi salah satu penyebab kematian tertinggi. Pelajari cara menjaga kesehatan jantung sejak dini dengan pola hidup sehat.',
      image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=800&q=80',
      category: 'Jantung',
      author: 'dr. Dewi Lestari, Sp.JP',
      date: '15 Jan 2025',
      readTime: '5 menit',
      slug: 'tips-menjaga-kesehatan-jantung',
    },
    {
      id: 2,
      title: 'Pentingnya Medical Check Up Rutin untuk Deteksi Dini Penyakit',
      excerpt: 'Medical check up adalah investasi kesehatan terbaik. Temukan berbagai paket MCU yang sesuai dengan kebutuhan Anda.',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80',
      category: 'Pencegahan',
      author: 'dr. Ahmad Fauzi, Sp.PD',
      date: '12 Jan 2025',
      readTime: '7 menit',
      slug: 'pentingnya-medical-check-up-rutin',
    },
    {
      id: 3,
      title: 'Panduan Lengkap Perawatan Bayi Baru Lahir untuk Orangtua',
      excerpt: 'Menjadi orangtua baru? Pelajari cara merawat bayi baru lahir dengan benar, mulai dari menyusui hingga menjaga kebersihan.',
      image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&q=80',
      category: 'Anak',
      author: 'dr. Siti Aminah, Sp.A',
      date: '10 Jan 2025',
      readTime: '8 menit',
      slug: 'panduan-perawatan-bayi-baru-lahir',
    },
    {
      id: 4,
      title: 'Mengenal Diabetes: Penyebab, Gejala, dan Cara Pencegahannya',
      excerpt: 'Diabetes adalah penyakit kronis yang memerlukan penanganan serius. Kenali gejala awal dan cara mencegahnya.',
      image: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?w=800&q=80',
      category: 'Penyakit Dalam',
      author: 'dr. Ahmad Fauzi, Sp.PD',
      date: '8 Jan 2025',
      readTime: '6 menit',
      slug: 'mengenal-diabetes',
    },
    {
      id: 5,
      title: 'Persiapan Persalinan: Hal yang Perlu Diketahui Ibu Hamil',
      excerpt: 'Trimester ketiga adalah masa persiapan persalinan. Ketahui apa saja yang harus disiapkan untuk proses melahirkan yang lancar.',
      image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&q=80',
      category: 'Kandungan',
      author: 'dr. Budi Santoso, Sp.OG',
      date: '5 Jan 2025',
      readTime: '9 menit',
      slug: 'persiapan-persalinan',
    },
    {
      id: 6,
      title: 'Atasi Sakit Punggung dengan Cara yang Tepat',
      excerpt: 'Sakit punggung mengganggu aktivitas? Temukan penyebab dan cara mengatasinya dengan efektif tanpa obat.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
      category: 'Ortopedi',
      author: 'dr. Rahmat Hidayat, Sp.B',
      date: '3 Jan 2025',
      readTime: '5 menit',
      slug: 'atasi-sakit-punggung',
    },
    {
      id: 7,
      title: 'Tips Menjaga Kesehatan Mata di Era Digital',
      excerpt: 'Mata lelah karena terlalu lama menatap layar? Pelajari cara merawat kesehatan mata untuk generasi digital.',
      image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=800&q=80',
      category: 'Mata',
      author: 'dr. Maya Kusuma, Sp.M',
      date: '1 Jan 2025',
      readTime: '4 menit',
      slug: 'kesehatan-mata-era-digital',
    },
  ];

  const scrollLeft = () => {
    const container = document.getElementById('articles-container');
    if (container) {
      container.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    const container = document.getElementById('articles-container');
    if (container) {
      container.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  const categoryColors: { [key: string]: string } = {
    'Jantung': 'bg-red-100 text-red-700',
    'Pencegahan': 'bg-green-100 text-green-700',
    'Anak': 'bg-blue-100 text-blue-700',
    'Penyakit Dalam': 'bg-purple-100 text-purple-700',
    'Kandungan': 'bg-pink-100 text-pink-700',
    'Ortopedi': 'bg-orange-100 text-orange-700',
    'Mata': 'bg-cyan-100 text-cyan-700',
  };

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-8 md:mb-12 gap-4 md:gap-6">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-2 bg-success-100 text-success-700 rounded-full text-sm font-semibold mb-4">
              Edukasi Kesehatan
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3 md:mb-4">
              Artikel{' '}
              <span className="text-gradient">
                Kesehatan Terbaru
              </span>
            </h2>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              Informasi dan tips kesehatan terpercaya dari dokter spesialis kami
            </p>
          </div>

          {/* View All Button - Desktop */}
          <Link
            href="/artikel"
            className="hidden lg:inline-flex items-center gap-2 px-6 py-3 bg-gradient-success rounded-xl font-bold text-white shadow-lg hover:shadow-xl transition-all hover:scale-105 shrink-0"
          >
            Lihat Semua Artikel
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {/* Articles Carousel */}
        <div className="relative">
          {/* Navigation Buttons - Desktop */}
          <button
            onClick={scrollLeft}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 h-12 w-12 rounded-full bg-white shadow-xl border-2 border-gray-200 items-center justify-center text-gray-700 hover:bg-success-50 hover:border-success-300 hover:text-success-700 transition-all hover:scale-110"
            aria-label="Previous articles"
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={2.5} />
          </button>

          <button
            onClick={scrollRight}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 h-12 w-12 rounded-full bg-white shadow-xl border-2 border-gray-200 items-center justify-center text-gray-700 hover:bg-success-50 hover:border-success-300 hover:text-success-700 transition-all hover:scale-110"
            aria-label="Next articles"
          >
            <ChevronRight className="h-6 w-6" strokeWidth={2.5} />
          </button>

          {/* Scrollable Container */}
          <div
            id="articles-container"
            className="flex gap-4 md:gap-6 overflow-x-auto pb-4 md:pb-6 scrollbar-hide snap-x snap-mandatory scroll-smooth px-2 md:px-0"
          >
            {articles.map((article, index) => (
              <Link
                key={article.id}
                href={`/informasi/artikel/${article.slug}`}
                className="shrink-0 w-70 md:w-[320px] lg:w-95 snap-center group"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <article className="h-full bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 group-hover:border-success-200">
                  {/* Article Image */}
                  <div className="relative h-44 md:h-52 overflow-hidden bg-linear-to-br from-success-100 to-blue-100">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Category Badge */}
                    <div className="absolute top-3 left-3 md:top-4 md:left-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 md:px-3 md:py-1.5 ${categoryColors[article.category] || 'bg-gray-100 text-gray-700'} rounded-full text-xs font-bold shadow-lg`}>
                        <Tag className="h-3 w-3" />
                        {article.category}
                      </span>
                    </div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>

                  {/* Article Content */}
                  <div className="p-4 md:p-6">
                    {/* Meta Info */}
                    <div className="flex items-center gap-3 md:gap-4 text-xs text-gray-500 mb-2 md:mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {article.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base md:text-lg lg:text-xl font-bold text-gray-900 mb-2 md:mb-3 group-hover:text-success-700 transition-colors line-clamp-2 leading-tight">
                      {article.title}
                    </h3>

                    {/* Excerpt - Hidden on small mobile */}
                    <p className="hidden sm:block text-sm text-gray-600 leading-relaxed mb-3 md:mb-4 line-clamp-2 md:line-clamp-3">
                      {article.excerpt}
                    </p>

                    {/* Author */}
                    <div className="pt-3 md:pt-4 border-t border-gray-100">
                      <p className="text-xs md:text-sm font-semibold text-gray-700 truncate">
                        {article.author}
                      </p>
                    </div>

                    {/* Read More Link */}
                    <div className="flex items-center gap-2 text-success-600 font-semibold mt-3 md:mt-4 group-hover:gap-3 transition-all">
                      <span className="text-xs md:text-sm">Baca Selengkapnya</span>
                      <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}

            {/* CTA Card di akhir */}
            <div className="shrink-0 w-70 md:w-[320px] lg:w-95 snap-start">
              <div className="h-full bg-linear-to-br from-success-500 to-success-600 rounded-xl md:rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center text-center shadow-xl hover:shadow-2xl transition-all hover:scale-105">
                <div className="h-16 w-16 md:h-20 md:w-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 md:mb-6">
                  <svg className="h-8 w-8 md:h-10 md:w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-xl md:text-2xl font-extrabold text-white mb-3 md:mb-4">
                  Ratusan Artikel Lainnya
                </h3>
                <p className="text-sm md:text-base text-white/90 mb-4 md:mb-6 leading-relaxed">
                  Jelajahi koleksi lengkap artikel kesehatan
                </p>
                <Link
                  href="/informasi/artikel"
                  className="px-6 md:px-8 py-2.5 md:py-3 bg-white text-success-700 rounded-xl font-bold hover:bg-gray-50 transition-all hover:scale-105 shadow-lg inline-flex items-center gap-2 text-sm md:text-base"
                >
                  Lihat Semua
                  <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Scroll Indicator - Mobile */}
          <div className="lg:hidden flex items-center justify-center gap-2 mt-4 md:mt-6">
            <div className="flex items-center gap-2 px-3 md:px-4 py-2 bg-success-100 rounded-full">
              <ChevronLeft className="h-4 w-4 text-success-600" />
              <span className="text-xs md:text-sm font-semibold text-success-700">Geser untuk artikel lainnya</span>
              <ChevronRight className="h-4 w-4 text-success-600" />
            </div>
          </div>
        </div>

        {/* View All Button - Mobile */}
        <div className="lg:hidden text-center mt-6 md:mt-8">
          <Link
            href="/informasi/artikel"
            className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-gradient-success rounded-xl font-bold text-white shadow-lg hover:shadow-xl transition-all hover:scale-105 text-sm md:text-base"
          >
            Lihat Semua Artikel
            <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
          </Link>
        </div>

        {/* Categories Quick Links */}
        <div className="mt-12 md:mt-16 flex items-center justify-center gap-2 md:gap-3 flex-wrap px-4">
          <span className="text-xs md:text-sm font-semibold text-gray-600 w-full sm:w-auto text-center sm:text-left mb-2 sm:mb-0">Kategori Populer:</span>
          {Object.keys(categoryColors).slice(0, 5).map((category) => (
            <Link
              key={category}
              href={`/informasi/artikel?category=${category.toLowerCase()}`}
              className={`px-3 md:px-4 py-1.5 md:py-2 ${categoryColors[category]} rounded-full text-xs md:text-sm font-semibold hover:scale-105 transition-transform`}
            >
              {category}
            </Link>
          ))}
        </div>
      </div>

      {/* Custom CSS for hiding scrollbar */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}