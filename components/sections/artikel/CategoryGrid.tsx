'use client';

import Link from 'next/link';
import { Calendar, Clock, ArrowRight, Tag, FileText, Newspaper } from 'lucide-react';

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

interface CategoryGridProps {
  category: 'kesehatan' | 'promo' | 'berita';
}

export default function CategoryGrid({ category }: CategoryGridProps) {
  const allArticles: Article[] = [
    {
      id: 1,
      title: 'Tips Menjaga Kesehatan Jantung di Usia Produktif',
      slug: 'tips-kesehatan-jantung',
      category: 'kesehatan',
      excerpt: 'Penyakit jantung menjadi salah satu penyebab kematian tertinggi. Pelajari cara menjaga kesehatan jantung sejak dini dengan pola hidup sehat.',
      image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=800&q=80',
      author: 'dr. Dewi Lestari, Sp.JP',
      date: '15 Jan 2025',
      readTime: '5 menit',
    },
    {
      id: 2,
      title: 'Promo Medical Check Up Januari 2025 - Diskon 30%',
      slug: 'promo-mcu-januari-2025',
      category: 'promo',
      excerpt: 'Dapatkan diskon hingga 30% untuk paket Medical Check Up di bulan Januari. Investasi kesehatan terbaik untuk Anda dan keluarga.',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80',
      author: 'Tim Marketing RSU Nirwana',
      date: '10 Jan 2025',
      readTime: '3 menit',
    },
    {
      id: 3,
      title: 'RSU Nirwana Raih Akreditasi KARS Paripurna',
      slug: 'akreditasi-kars-paripurna',
      category: 'berita',
      excerpt: 'RSU Nirwana Banjarbaru berhasil meraih akreditasi KARS Paripurna, menandai komitmen kami dalam memberikan pelayanan kesehatan terbaik.',
      image: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=800&q=80',
      author: 'Humas RSU Nirwana',
      date: '8 Jan 2025',
      readTime: '4 menit',
    },
    {
      id: 4,
      title: 'Pentingnya Vaksinasi Anak untuk Kesehatan Optimal',
      slug: 'pentingnya-vaksinasi-anak',
      category: 'kesehatan',
      excerpt: 'Vaksinasi adalah salah satu cara terbaik melindungi anak dari berbagai penyakit berbahaya. Ketahui jadwal vaksinasi yang tepat.',
      image: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&q=80',
      author: 'dr. Siti Aminah, Sp.A',
      date: '5 Jan 2025',
      readTime: '6 menit',
    },
    {
      id: 5,
      title: 'Paket Persalinan Normal & Caesar Hemat 20%',
      slug: 'paket-persalinan-hemat',
      category: 'promo',
      excerpt: 'Sambut kelahiran buah hati dengan tenang. Paket persalinan lengkap dengan fasilitas modern dan dokter berpengalaman.',
      image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&q=80',
      author: 'Tim Marketing RSU Nirwana',
      date: '3 Jan 2025',
      readTime: '4 menit',
    },
    {
      id: 6,
      title: 'Grand Opening Poliklinik Jantung dengan Fasilitas Baru',
      slug: 'grand-opening-poli-jantung',
      category: 'berita',
      excerpt: 'RSU Nirwana membuka Poliklinik Jantung dengan peralatan Echo dan Treadmill terbaru untuk diagnosis yang lebih akurat.',
      image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=800&q=80',
      author: 'Humas RSU Nirwana',
      date: '1 Jan 2025',
      readTime: '5 menit',
    },
    {
      id: 7,
      title: 'Mengenal Diabetes: Penyebab, Gejala dan Pencegahan',
      slug: 'mengenal-diabetes',
      category: 'kesehatan',
      excerpt: 'Diabetes adalah penyakit kronis yang memerlukan penanganan serius. Kenali gejala awal dan cara mencegahnya sejak dini.',
      image: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?w=800&q=80',
      author: 'dr. Ahmad Fauzi, Sp.PD',
      date: '28 Des 2024',
      readTime: '7 menit',
    },
    {
      id: 8,
      title: 'Promo Khusus Paket Operasi Katarak',
      slug: 'promo-operasi-katarak',
      category: 'promo',
      excerpt: 'Dapatkan harga spesial untuk operasi katarak dengan dokter spesialis mata berpengalaman. Kembali melihat dengan jelas.',
      image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=800&q=80',
      author: 'Tim Marketing RSU Nirwana',
      date: '25 Des 2024',
      readTime: '4 menit',
    },
    {
      id: 9,
      title: 'RSU Nirwana Gelar Bakti Sosial Pemeriksaan Gratis',
      slug: 'bakti-sosial-pemeriksaan-gratis',
      category: 'berita',
      excerpt: 'Dalam rangka HUT ke-20, RSU Nirwana menggelar bakti sosial pemeriksaan kesehatan gratis untuk 500 warga kurang mampu.',
      image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&q=80',
      author: 'Humas RSU Nirwana',
      date: '20 Des 2024',
      readTime: '5 menit',
    },
  ];

  const filteredArticles = allArticles.filter((article) => article.category === category);

  const categoryColors: { [key: string]: string } = {
    kesehatan: 'bg-red-100 text-red-700',
    promo: 'bg-orange-100 text-orange-700',
    berita: 'bg-blue-100 text-blue-700',
  };

  const categoryLabels: { [key: string]: string } = {
    kesehatan: 'Kesehatan',
    promo: 'Promo',
    berita: 'Berita',
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Article Count */}
        <div className="mb-8">
          <p className="text-gray-600">
            Menampilkan <strong className="text-gray-900">{filteredArticles.length}</strong> artikel
          </p>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {filteredArticles.map((article, index) => (
              <Link
                key={article.id}
                href={`/artikel/${article.category}/${article.slug}`}
                className="group"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <article className="h-full bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 group-hover:border-success-200">
                  {/* Image */}
                  <div className="relative h-32 md:h-52 overflow-hidden bg-linear-to-br from-success-100 to-green-100">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Category Badge */}
                    <div className="absolute top-2 left-2 md:top-4 md:left-4">
                      <span className={`inline-flex items-center gap-0.5 md:gap-1 px-2 py-1 md:px-3 md:py-1.5 ${categoryColors[article.category]} rounded-full text-[10px] md:text-xs font-bold shadow-lg`}>
                        <Tag className="h-2.5 w-2.5 md:h-3 md:w-3" />
                        <span className="hidden sm:inline">{categoryLabels[article.category]}</span>
                        <span className="sm:hidden">{categoryLabels[article.category].substring(0, 3)}</span>
                      </span>
                    </div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>

                  {/* Content */}
                  <div className="p-3 md:p-6">
                    {/* Meta Info - Hidden on mobile */}
                    <div className="hidden md:flex items-center gap-4 text-xs text-gray-500 mb-3">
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
                    <h3 className="text-sm md:text-xl font-bold text-gray-900 mb-2 md:mb-3 group-hover:text-success-700 transition-colors line-clamp-2 leading-tight">
                      {article.title}
                    </h3>

                    {/* Excerpt - Hidden on mobile */}
                    <p className="hidden md:block text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>

                    {/* Author */}
                    <div className="pt-2 md:pt-4 border-t border-gray-100">
                      <p className="text-xs md:text-sm font-semibold text-gray-700 line-clamp-1">
                        {article.author}
                      </p>
                    </div>

                    {/* Read More Link */}
                    <div className="flex items-center gap-1 md:gap-2 text-success-600 font-semibold mt-2 md:mt-4 group-hover:gap-3 transition-all">
                      <span className="text-xs md:text-sm">Baca</span>
                      <ArrowRight className="h-3 w-3 md:h-4 md:w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-gray-100 mb-4">
              <FileText className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Artikel Tidak Ditemukan</h3>
            <p className="text-gray-600">Belum ada artikel di kategori ini</p>
          </div>
        )}

        {/* Back to All Articles */}
        <div className="mt-16 text-center">
          <Link
            href="/artikel"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gray-100 hover:bg-gray-200 rounded-xl font-bold text-gray-700 transition-all hover:scale-105"
          >
            <Newspaper className="h-5 w-5 rotate-180" />
            Lihat Semua Artikel
          </Link>
        </div>
      </div>
    </section>
  );
}