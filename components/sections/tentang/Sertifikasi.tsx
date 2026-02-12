'use client';

import { 
    Shield,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function Sertifikasi () {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const certifications = [
    {
      id: 1,
      name: 'Akreditasi KARS',
      description: 'Terakreditasi oleh Komisi Akreditasi Rumah Sakit dengan standar pelayanan nasional',
      logo: 'https://via.placeholder.com/200x100/22c55e/ffffff?text=KARS',
      year: '2023'
    },
    {
      id: 2,
      name: 'ISO 9001:2015',
      description: 'Sertifikasi sistem manajemen mutu internasional',
      logo: 'https://via.placeholder.com/200x100/3b82f6/ffffff?text=ISO+9001',
      year: '2022'
    },
    {
      id: 3,
      name: 'BPJS Kesehatan',
      description: 'Rumah sakit mitra resmi BPJS Kesehatan',
      logo: 'https://via.placeholder.com/200x100/10b981/ffffff?text=BPJS',
      year: '2014'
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
    const nextIndex = currentIndex < certifications.length - 1 ? currentIndex + 1 : 0;
    scrollToIndex(nextIndex);
  };

  const handlePrev = () => {
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : certifications.length - 1;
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
        <section className="py-12 md:py-16 lg:py-20 bg-linear-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12 lg:mb-16">
            <span className="inline-block px-4 py-2 bg-success-100 text-success-700 rounded-full text-sm font-semibold mb-4">
              Akreditasi & Sertifikasi
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3 md:mb-4">
              Terpercaya &{' '}
              <span className="text-gradient">
                Tersertifikasi
              </span>
            </h2>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              Pengakuan resmi atas standar kualitas pelayanan kami
            </p>
          </div>

          {/* Mobile Carousel (md:hidden) */}
          <div className="md:hidden mb-8">
            <div className="relative">
              {/* Carousel Container */}
              <div 
                ref={scrollRef}
                className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-4 pb-2"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="shrink-0 w-full snap-center"
                  >
                    <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100 text-center h-full">
                      <div className="mb-5 flex items-center justify-center">
                        <img
                          src={cert.logo}
                          alt={cert.name}
                          className="h-20 object-contain"
                        />
                      </div>

                      <div className="inline-block px-3 py-1 bg-success-100 text-success-700 rounded-full text-sm font-bold mb-3">
                        Sejak {cert.year}
                      </div>

                      <h3 className="text-lg font-bold text-gray-900 mb-3">
                        {cert.name}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={handlePrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 bg-white rounded-full p-2 shadow-lg border border-gray-200 hover:bg-gray-50 transition-colors z-10"
                aria-label="Previous"
              >
                <ChevronLeft className="h-5 w-5 text-gray-700" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 bg-white rounded-full p-2 shadow-lg border border-gray-200 hover:bg-gray-50 transition-colors z-10"
                aria-label="Next"
              >
                <ChevronRight className="h-5 w-5 text-gray-700" />
              </button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {certifications.map((_, index) => (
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

          {/* Desktop: Grid (hidden md:grid) */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {certifications.map((cert, index) => (
              <div
                key={cert.id}
                className="group"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 group-hover:border-success-200 text-center">
                  <div className="mb-5 lg:mb-6 flex items-center justify-center">
                    <img
                      src={cert.logo}
                      alt={cert.name}
                      className="h-20 object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  <div className="inline-block px-3 py-1 bg-success-100 text-success-700 rounded-full text-sm font-bold mb-3 lg:mb-4">
                    Sejak {cert.year}
                  </div>

                  <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-2 lg:mb-3">
                    {cert.name}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Card - Responsive */}
          <div className="mt-8 md:mt-12 lg:mt-16 max-w-4xl mx-auto">
            <div className="bg-gradient-soft rounded-xl md:rounded-2xl p-6 md:p-8 lg:p-12 border-2 border-success-200">
              <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 text-center md:text-left">
                <div className="shrink-0">
                  <div className="h-16 w-16 md:h-20 md:w-20 rounded-xl md:rounded-2xl bg-gradient-success flex items-center justify-center shadow-xl">
                    <Shield className="h-8 w-8 md:h-10 md:w-10 text-white" strokeWidth={2.5} />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-2 md:mb-3">
                    Komitmen Terhadap Kualitas
                  </h3>
                  <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                    Kami terus berkomitmen untuk meningkatkan standar pelayanan melalui sertifikasi dan akreditasi nasional. Setiap penghargaan adalah bukti dedikasi kami dalam memberikan pelayanan kesehatan terbaik.
                  </p>
                </div>
              </div>
            </div>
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