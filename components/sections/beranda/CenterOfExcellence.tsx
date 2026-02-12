'use client';

import Link from 'next/link';
import { 
  Zap, 
  Stethoscope, 
  Bed, 
  ClipboardList, 
  TestTube, 
  Scan,
  Heart,
  Syringe,
  Brain,
  Baby,
  Eye,
  Bone,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface Excellence {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
  href: string;
  gradient: string;
  iconColor: string;
}

export default function CenterOfExcellence() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const excellences: Excellence[] = [
    {
      id: 1,
      title: 'Instalasi Gawat Darurat',
      description: 'Layanan IGD 24/7 dengan tim medis siaga dan ambulance standby',
      icon: Zap,
      href: '/layanan/igd',
      gradient: 'from-red-500 to-orange-500',
      iconColor: 'text-red-500',
    },
    {
      id: 2,
      title: 'Jantung & Pembuluh Darah',
      description: 'Pelayanan kardiologi dengan peralatan EKG, Echo, dan Treadmill',
      icon: Heart,
      href: '/layanan/jantung',
      gradient: 'from-pink-500 to-red-500',
      iconColor: 'text-pink-500',
    },
    {
      id: 3,
      title: 'Bedah & Operasi',
      description: 'Ruang operasi modern dengan standar sterilisasi tinggi',
      icon: Stethoscope,
      href: '/layanan/bedah',
      gradient: 'from-blue-500 to-cyan-500',
      iconColor: 'text-blue-500',
    },
    {
      id: 4,
      title: 'Laboratorium Klinik',
      description: 'Pemeriksaan lab lengkap dengan hasil akurat dan cepat',
      icon: TestTube,
      href: '/layanan/laboratorium',
      gradient: 'from-purple-500 to-pink-500',
      iconColor: 'text-purple-500',
    },
    {
      id: 5,
      title: 'Radiologi & Imaging',
      description: 'Fasilitas Rontgen, USG, CT-Scan untuk diagnosis presisi',
      icon: Scan,
      href: '/layanan/radiologi',
      gradient: 'from-indigo-500 to-blue-500',
      iconColor: 'text-indigo-500',
    },
    {
      id: 6,
      title: 'Medical Check Up',
      description: 'Paket pemeriksaan kesehatan menyeluruh untuk pencegahan',
      icon: ClipboardList,
      href: '/layanan/mcu',
      gradient: 'from-green-500 to-teal-500',
      iconColor: 'text-green-500',
    },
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
    const nextIndex = currentIndex < excellences.length - 1 ? currentIndex + 1 : 0;
    scrollToIndex(nextIndex);
  };

  const handlePrev = () => {
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : excellences.length - 1;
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
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12 lg:mb-16">
          <span className="inline-block px-4 py-2 bg-success-100 text-success-700 rounded-full text-sm font-semibold mb-4">
            Layanan Unggulan Kami
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3 md:mb-4">
            Center of{' '}
            <span className="text-gradient">
              Excellence
            </span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed">
            Pelayanan kesehatan berkualitas tinggi dengan teknologi modern dan tenaga medis profesional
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
              {excellences.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="shrink-0 w-full snap-center"
                  >
                    <Link
                      href={item.href}
                      className="group block h-full"
                    >
                      {/* Card */}
                      <div className="relative h-full bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100 overflow-hidden">
                        {/* Background Gradient */}
                        <div className={`absolute inset-0 bg-linear-to-br ${item.gradient} opacity-0 group-active:opacity-5 transition-opacity duration-300`}></div>
                        
                        {/* Icon Container */}
                        <div className="relative mb-4">
                          <div className="relative inline-block">
                            {/* Icon Background Glow */}
                            <div className={`absolute inset-0 bg-linear-to-br ${item.gradient} blur-xl opacity-20`}></div>
                            
                            {/* Icon */}
                            <div className={`relative h-14 w-14 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center shadow-lg`}>
                              <Icon className="h-7 w-7 text-white" strokeWidth={2.5} />
                            </div>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="relative">
                          <h3 className="text-lg font-bold text-gray-900 mb-2">
                            {item.title}
                          </h3>
                          <p className="text-gray-600 leading-relaxed text-sm mb-3">
                            {item.description}
                          </p>

                          {/* Read More Link */}
                          <div className="flex items-center gap-2 text-success-600 font-semibold text-sm">
                            <span>Selengkapnya</span>
                            <svg 
                              className="h-4 w-4" 
                              fill="none" 
                              viewBox="0 0 24 24" 
                              stroke="currentColor"
                              strokeWidth={2.5}
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                          </div>
                        </div>

                        {/* Decorative Corner */}
                        <div className="absolute top-0 right-0 w-20 h-20 opacity-5">
                          <Icon className={`h-full w-full ${item.iconColor}`} strokeWidth={1} />
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {excellences.map((_, index) => (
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
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {excellences.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="group relative"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                {/* Card */}
                <div className="relative h-full bg-white rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 group-hover:border-success-200 overflow-hidden">
                  {/* Background Gradient on Hover */}
                  <div className={`absolute inset-0 bg-linear-to-br ${item.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                  
                  {/* Icon Container */}
                  <div className="relative mb-5 lg:mb-6">
                    <div className="relative inline-block">
                      {/* Icon Background Glow */}
                      <div className={`absolute inset-0 bg-linear-to-br ${item.gradient} blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300`}></div>
                      
                      {/* Icon */}
                      <div className={`relative h-14 w-14 lg:h-16 lg:w-16 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                        <Icon className="h-7 w-7 lg:h-8 lg:w-8 text-white" strokeWidth={2.5} />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative">
                    <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-2 lg:mb-3 group-hover:text-success-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm lg:text-base text-gray-600 leading-relaxed mb-3 lg:mb-4">
                      {item.description}
                    </p>

                    {/* Read More Link */}
                    <div className="flex items-center gap-2 text-success-600 font-semibold text-sm lg:text-base group-hover:gap-3 transition-all">
                      <span>Selengkapnya</span>
                      <svg 
                        className="h-4 w-4 lg:h-5 lg:w-5 group-hover:translate-x-1 transition-transform" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>

                  {/* Decorative Corner */}
                  <div className="absolute top-0 right-0 w-20 h-20 lg:w-24 lg:h-24 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Icon className={`h-full w-full ${item.iconColor}`} strokeWidth={1} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12 md:mt-16">
          <Link
            href="/layanan"
            className="inline-flex items-center gap-3 px-6 md:px-8 py-3 md:py-4 bg-gradient-success rounded-xl font-bold text-white shadow-lg hover:shadow-2xl transition-all hover:scale-105 active:scale-95 text-sm md:text-base"
          >
            <Stethoscope className="h-5 w-5" />
            Lihat Semua Layanan
          </Link>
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