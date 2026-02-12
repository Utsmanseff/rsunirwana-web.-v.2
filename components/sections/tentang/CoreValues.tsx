'use client';

import { 
  Handshake,
  Shield,
  Zap,
  UserCheck,
  Award,
  Heart,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function CoreValues () {
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollRef = useRef<HTMLDivElement>(null);

    const values = [
        {
          id: 1,
          icon: Heart,
          title: 'Empati & Kepedulian',
          description: 'Kami memahami dan peduli terhadap kondisi setiap pasien dengan sepenuh hati',
          gradient: 'from-red-500 to-pink-500'
        },
        {
          id: 2,
          icon: Award,
          title: 'Profesionalisme',
          description: 'Tenaga medis terlatih dengan standar kompetensi tertinggi',
          gradient: 'from-blue-500 to-cyan-500'
        },
        {
          id: 3,
          icon: Shield,
          title: 'Integritas',
          description: 'Kejujuran dan transparansi dalam setiap tindakan medis',
          gradient: 'from-green-500 to-emerald-500'
        },
        {
          id: 4,
          icon: Zap,
          title: 'Inovasi',
          description: 'Terus berinovasi dengan teknologi dan metode terkini',
          gradient: 'from-yellow-500 to-orange-500'
        },
        {
          id: 5,
          icon: Handshake,
          title: 'Kolaborasi',
          description: 'Kerjasama tim yang solid untuk hasil terbaik',
          gradient: 'from-purple-500 to-pink-500'
        },
        {
          id: 6,
          icon: UserCheck,
          title: 'Kepuasan Pasien',
          description: 'Prioritas utama kami adalah kesembuhan dan kenyamanan Anda',
          gradient: 'from-indigo-500 to-blue-500'
        }
      ];

    const scrollToIndex = (index: number) => {
      if (scrollRef.current) {
        const cardWidth = scrollRef.current.offsetWidth;
        scrollRef.current.scrollTo({
          left: index * cardWidth,
          behavior: 'smooth'
        });
      }
      setCurrentIndex(index);
    };

    const handleNext = () => {
      const nextIndex = currentIndex < values.length - 1 ? currentIndex + 1 : 0;
      scrollToIndex(nextIndex);
    };

    const handlePrev = () => {
      const prevIndex = currentIndex > 0 ? currentIndex - 1 : values.length - 1;
      scrollToIndex(prevIndex);
    };

    useEffect(() => {
      const handleScroll = () => {
        if (scrollRef.current) {
          const scrollLeft = scrollRef.current.scrollLeft;
          const cardWidth = scrollRef.current.offsetWidth;
          const newIndex = Math.round(scrollLeft / cardWidth);
          setCurrentIndex(newIndex);
        }
      };

      const ref = scrollRef.current;
      if (ref) {
        ref.addEventListener('scroll', handleScroll);
        return () => ref.removeEventListener('scroll', handleScroll);
      }
    }, []);

    return (
        <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12 lg:mb-16">
            <span className="inline-block px-4 py-2 bg-success-100 text-success-700 rounded-full text-sm font-semibold mb-4">
              Nilai-Nilai Kami
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3 md:mb-4">
              Prinsip yang{' '}
              <span className="text-gradient">
                Kami Pegang
              </span>
            </h2>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              Nilai-nilai fundamental yang menjadi landasan setiap tindakan kami
            </p>
          </div>

          {/* Mobile Carousel (md:hidden) */}
          <div className="md:hidden">
            <div className="relative">
              {/* Carousel Container */}
              <div 
                ref={scrollRef}
                className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-4 pb-2"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {values.map((value) => {
                  const Icon = value.icon;
                  return (
                    <div
                      key={value.id}
                      className="shrink-0 w-full snap-center"
                    >
                      <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100 h-full">
                        <div className="mb-5">
                          <div className="relative inline-block">
                            <div className={`absolute inset-0 bg-linear-to-br ${value.gradient} blur-xl opacity-30`}></div>
                            <div className={`relative h-14 w-14 rounded-xl bg-linear-to-br ${value.gradient} flex items-center justify-center shadow-lg`}>
                              <Icon className="h-7 w-7 text-white" strokeWidth={2.5} />
                            </div>
                          </div>
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 mb-3">
                          {value.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-sm">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {values.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollToIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    currentIndex === index 
                      ? 'w-8 bg-success-600' 
                      : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Desktop Grid (hidden md:grid) */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.id}
                  className="group"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                  }}
                >
                  <div className="h-full bg-white rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 group-hover:border-success-200">
                    <div className="mb-5 lg:mb-6">
                      <div className="relative inline-block">
                        <div className={`absolute inset-0 bg-linear-to-br ${value.gradient} blur-xl opacity-30 group-hover:opacity-50 transition-opacity`}></div>
                        <div className={`relative h-14 w-14 lg:h-16 lg:w-16 rounded-2xl bg-linear-to-br ${value.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                          <Icon className="h-7 w-7 lg:h-8 lg:w-8 text-white" strokeWidth={2.5} />
                        </div>
                      </div>
                    </div>

                    <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-2 lg:mb-3 group-hover:text-success-700 transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-sm lg:text-base text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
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