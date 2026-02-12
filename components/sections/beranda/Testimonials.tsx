'use client';

import { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  age: number;
  treatment: string;
  rating: number;
  comment: string;
  image: string;
  date: string;
}

export default function Testimonials() {
  const [scrollPosition, setScrollPosition] = useState(0);

  // Data dummy testimoni
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Ibu Siti Rahayu',
      age: 42,
      treatment: 'Medical Check Up',
      rating: 5,
      comment: 'Pelayanan sangat memuaskan! Dokter dan perawat sangat ramah. Fasilitas ruang tunggu juga nyaman dan bersih. Proses pemeriksaan cepat dan hasil lab keluar tepat waktu.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
      date: '2 minggu lalu',
    },
    {
      id: 2,
      name: 'Bapak Ahmad Wijaya',
      age: 55,
      treatment: 'Rawat Inap - Bedah',
      rating: 5,
      comment: 'Operasi berjalan lancar, tim medis sangat profesional. Kamar rawat inap bersih dan nyaman. Perawat selalu sigap membantu. Terima kasih RSU Nirwana!',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      date: '1 bulan lalu',
    },
    {
      id: 3,
      name: 'Ibu Dewi Lestari',
      age: 35,
      treatment: 'Konsultasi Kandungan',
      rating: 5,
      comment: 'Dr. Budi sangat sabar menjelaskan kondisi kehamilan saya. Alat USG modern dan hasilnya jelas. Recommended banget untuk ibu hamil!',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
      date: '3 minggu lalu',
    },
    {
      id: 4,
      name: 'Bapak Joko Susanto',
      age: 48,
      treatment: 'Konsultasi Jantung',
      rating: 5,
      comment: 'Pemeriksaan jantung lengkap dengan EKG dan Echo. Dokter spesialis jantung menjelaskan dengan detail. Harga terjangkau untuk kualitas pelayanan yang diberikan.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
      date: '2 bulan lalu',
    },
    {
      id: 5,
      name: 'Ibu Rina Kusuma',
      age: 29,
      treatment: 'Rawat Jalan Anak',
      rating: 5,
      comment: 'Anak saya diperiksa dengan teliti oleh dr. Siti. Poliklinik anak sangat ramah anak dengan dekorasi yang ceria. Staff juga sangat membantu.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
      date: '1 minggu lalu',
    },
    {
      id: 6,
      name: 'Bapak Andi Pratama',
      age: 38,
      treatment: 'IGD - Kecelakaan',
      rating: 5,
      comment: 'Ditangani cepat saat kecelakaan. Tim IGD sangat responsif dan profesional. Ambulans juga datang tepat waktu. Alhamdulillah sudah sembuh total.',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
      date: '3 bulan lalu',
    },
  ];

  const scrollLeft = () => {
    const container = document.getElementById('testimonials-container');
    if (container) {
      container.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    const container = document.getElementById('testimonials-container');
    if (container) {
      container.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-2 pb-20 lg:pt-4 lg:pb-24 bg-linear-to-b from-white via-success-50/30 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-2 bg-success-100 text-success-700 rounded-full text-sm font-semibold mb-4">
            Kepercayaan Pasien
          </span>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Apa Kata{' '}
            <span className="text-gradient">
              Pasien Kami?
            </span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Testimoni nyata dari pasien yang telah merasakan pelayanan terbaik kami
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Navigation Buttons - Desktop */}
          <button
            onClick={scrollLeft}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 h-12 w-12 rounded-full bg-white shadow-xl border-2 border-gray-200 items-center justify-center text-gray-700 hover:bg-success-50 hover:border-success-300 hover:text-success-700 transition-all hover:scale-110"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={2.5} />
          </button>

          <button
            onClick={scrollRight}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 h-12 w-12 rounded-full bg-white shadow-xl border-2 border-gray-200 items-center justify-center text-gray-700 hover:bg-success-50 hover:border-success-300 hover:text-success-700 transition-all hover:scale-110"
            aria-label="Next testimonials"
          >
            <ChevronRight className="h-6 w-6" strokeWidth={2.5} />
          </button>

          {/* Scrollable Container */}
          <div
            id="testimonials-container"
            className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory scroll-smooth"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="shrink-0 w-[85%] sm:w-100 snap-center"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className="h-full bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-success-200 relative group">
                  {/* Quote Icon */}
                  <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Quote className="h-20 w-20 text-success-500" fill="currentColor" />
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < testimonial.rating
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-gray-700 leading-relaxed mb-6 relative z-10 line-clamp-5">
                    "{testimonial.comment}"
                  </p>

                  {/* Patient Info */}
                  <div className="flex items-center gap-4 pt-6 border-t-2 border-gray-100">
                    {/* Avatar */}
                    <div className="shrink-0 h-14 w-14 rounded-full overflow-hidden ring-4 ring-success-100">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 truncate">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-success-600 font-semibold truncate">
                        {testimonial.treatment}
                      </p>
                      <p className="text-xs text-gray-500">
                        {testimonial.age} tahun • {testimonial.date}
                      </p>
                    </div>
                  </div>

                  {/* Decorative Gradient */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-success rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              </div>
            ))}

            {/* CTA Card di akhir */}
            <div className="shrink-0 w-[85%] sm:w-100 snap-start">
              <div className="h-full bg-gradient-success rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-xl hover:shadow-2xl transition-all hover:scale-105">
                <div className="h-20 w-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6">
                  <Star className="h-10 w-10 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-2xl font-extrabold text-white mb-4">
                  Bagikan Pengalaman Anda
                </h3>
                <p className="text-white/90 mb-6 leading-relaxed">
                  Testimoni Anda sangat berarti bagi kami untuk terus meningkatkan pelayanan
                </p>
                <button className="px-8 py-3 bg-white text-success-700 rounded-xl font-bold hover:bg-gray-50 transition-all hover:scale-105 shadow-lg">
                  Tulis Testimoni
                </button>
              </div>
            </div>
          </div>

          {/* Scroll Indicator - Mobile */}
          <div className="lg:hidden flex items-center justify-center gap-2 mt-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-success-100 rounded-full">
              <ChevronLeft className="h-4 w-4 text-success-600" />
              <span className="text-sm font-semibold text-success-700">Geser untuk lihat lebih banyak</span>
              <ChevronRight className="h-4 w-4 text-success-600" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg border-2 border-gray-100">
            <div className="text-4xl font-extrabold text-success-600 mb-2">98%</div>
            <p className="text-sm font-semibold text-gray-600">Kepuasan Pasien</p>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg border-2 border-gray-100">
            <div className="text-4xl font-extrabold text-success-600 mb-2">4.9</div>
            <p className="text-sm font-semibold text-gray-600">Rating Google</p>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg border-2 border-gray-100">
            <div className="text-4xl font-extrabold text-success-600 mb-2">500+</div>
            <p className="text-sm font-semibold text-gray-600">Ulasan Positif</p>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg border-2 border-gray-100">
            <div className="text-4xl font-extrabold text-success-600 mb-2">15K+</div>
            <p className="text-sm font-semibold text-gray-600">Pasien/Tahun</p>
          </div>
        </div>
      </div>
    </section>
  );
}