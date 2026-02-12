'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Partner {
  id: number;
  name: string;
  logo: string;
  category: string;
}

export default function Partners() {
  const partners: Partner[] = [
    {
      id: 1,
      name: 'BPJS Kesehatan',
      logo: '/images/Mitra/bpjsk.webp',
      category: 'Asuransi Kesehatan',
    },
    {
      id: 2,
      name: 'BPJS Ketenagakerjaan',
      logo: '/images/Mitra/bpjs-k.webp',
      category: 'Asuransi Kesehatan',
    },
    {
      id: 3,
      name: 'YKKBI',
      logo: '/images/Mitra/ykkbi.webp',
      category: 'Asuransi Kesehatan',
    },
    {
      id: 4,
      name: 'Jasa Raharja',
      logo: '/images/Mitra/js-rhrj.webp',
      category: 'Asuransi',
    },
    {
      id: 5,
      name: 'CheilJedang',
      logo: '/images/Mitra/cj.webp',
      category: 'Korporat',
    },
    {
      id: 6,
      name: 'HPU',
      logo: '/images/Mitra/hpu.webp',
      category: 'Korporat',
    },
    {
      id: 7,
      name: 'Bhumi Rantau Energi',
      logo: '/images/Mitra/bre.webp',
      category: 'Korporat',
    },
    {
      id: 8,
      name: 'Kalimantan Prima Persada',
      logo: '/images/Mitra/kpp.webp',
      category: 'Korporat',
    },
  ];

  const scrollLeft = () => {
    const container = document.getElementById('partners-container');
    if (container) {
      container.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    const container = document.getElementById('partners-container');
    if (container) {
      container.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-8 pb-12 md:pt-12 md:pb-16 lg:pt-16 lg:pb-20 bg-linear-to-b from-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12">
          <span className="inline-block px-4 py-2 bg-success-100 text-success-700 rounded-full text-sm font-semibold mb-4">
            Dipercaya Berbagai Institusi
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3 md:mb-4">
            Mitra{' '}
            <span className="text-gradient">
              Kami
            </span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed">
            RSU Nirwana bekerja sama dengan berbagai asuransi dan perusahaan terkemuka
          </p>
        </div>

        {/* Partners Carousel */}
        <div className="relative">
          {/* Navigation Buttons - Desktop */}
          <button
            onClick={scrollLeft}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 h-12 w-12 rounded-full bg-white shadow-lg items-center justify-center text-gray-700 hover:bg-success-50 hover:text-success-700 transition-all hover:scale-110"
            aria-label="Previous partners"
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={2.5} />
          </button>

          <button
            onClick={scrollRight}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 h-12 w-12 rounded-full bg-white shadow-lg items-center justify-center text-gray-700 hover:bg-success-50 hover:text-success-700 transition-all hover:scale-110"
            aria-label="Next partners"
          >
            <ChevronRight className="h-6 w-6" strokeWidth={2.5} />
          </button>

          {/* Scrollable Container */}
          <div
            id="partners-container"
            className="flex gap-8 md:gap-12 overflow-x-auto pb-4 md:pb-6 scrollbar-hide snap-x snap-mandatory scroll-smooth px-4 md:px-0"
          >
            {partners.map((partner, index) => (
              <div
                key={partner.id}
                className="shrink-0 snap-center group"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                {/* Logo Container - Centered */}
                <div className="relative h-20 w-48 md:h-24 md:w-60 flex items-center justify-center bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain transition-all duration-300 group-hover:scale-110"
                  />
                  
                  {/* Tooltip on Hover - Desktop only */}
                  <div className="hidden md:block absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-4 py-2 bg-gray-900 text-white text-sm font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none shadow-xl">
                    {partner.name}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
                      <div className="w-2 h-2 bg-gray-900 transform rotate-45"></div>
                    </div>
                  </div>
                </div>

                {/* Partner Name - Mobile only */}
                <p className="md:hidden text-center text-xs text-gray-600 font-medium mt-2 px-2">
                  {partner.name}
                </p>
              </div>
            ))}
          </div>

          {/* Scroll Indicator - Mobile */}
          <div className="lg:hidden flex items-center justify-center gap-2 mt-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-success-100 rounded-full">
              <ChevronLeft className="h-4 w-4 text-success-600" />
              <span className="text-xs md:text-sm font-semibold text-success-700">Geser untuk mitra lainnya</span>
              <ChevronRight className="h-4 w-4 text-success-600" />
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