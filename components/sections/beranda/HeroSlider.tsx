'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaPrimary: {
    text: string;
    href: string;
  };
  ctaSecondary?: {
    text: string;
    href: string;
  };
}

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides: Slide[] = [
    {
      id: 1,
      title: 'Kesehatan Anda',
      subtitle: 'Prioritas Kami',
      description: 'Layanan kesehatan terpercaya dengan fasilitas modern dan tenaga medis profesional',
      image: '/images/ruangan.webp',
      ctaPrimary: {
        text: 'Buat Janji Sekarang',
        href: '/appointment',
      },
      ctaSecondary: {
        text: 'Lihat Layanan',
        href: '/layanan',
      },
    },
    {
      id: 2,
      title: 'IGD 24 Jam',
      subtitle: 'Siap Melayani Anda',
      description: 'Instalasi Gawat Darurat dengan tim medis siaga 24/7 untuk keadaan darurat Anda',
      image: '/images/UGD.webp',
      ctaPrimary: {
        text: 'Hubungi IGD',
        href: '/emergency',
      },
      ctaSecondary: {
        text: 'Informasi IGD',
        href: '/layanan/igd',
      },
    },
    {
      id: 3,
      title: 'Medical Check Up',
      subtitle: 'Cegah Lebih Baik',
      description: 'Paket pemeriksaan kesehatan lengkap dengan harga terjangkau',
      image: '/images/RFA1.webp',
      ctaPrimary: {
        text: 'Lihat Paket MCU',
        href: '/layanan/mcu',
      },
      ctaSecondary: {
        text: 'Konsultasi',
        href: '/kontak',
      },
    },
    {
      id: 4,
      title: 'Dokter Spesialis',
      subtitle: 'Berpengalaman',
      description: '50+ dokter spesialis siap memberikan pelayanan terbaik untuk kesehatan Anda',
      image: '/images/cangkok2.webp',
      ctaPrimary: {
        text: 'Cari Dokter',
        href: '/dokter',
      },
      ctaSecondary: {
        text: 'Jadwal Dokter',
        href: '/dokter/jadwal',
      },
    },
  ];

  // Auto-play slider
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    goToSlide((currentSlide + 1) % slides.length);
  };

  const prevSlide = () => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-150 lg:h-175 overflow-hidden bg-gray-900">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            index === currentSlide
              ? 'opacity-100 translate-x-0'
              : index < currentSlide
              ? 'opacity-0 -translate-x-full'
              : 'opacity-0 translate-x-full'
          }`}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          >
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-linear-to-r from-primary-900/95 via-primary-800/80 to-transparent"></div>
          </div>

          {/* Content */}
          <div className="relative h-full container mx-auto px-4">
            <div className="flex items-center h-full">
              <div className="max-w-2xl text-white lg:ml-20">
                <div
                  className={`transform transition-all duration-700 delay-200 ${
                    index === currentSlide
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-10 opacity-0'
                  }`}
                >
                  <h1 className="text-3xl md:text-4xl lg:text-7xl font-extrabold mb-3 lg:mb-4 leading-tight">
                    {slide.title}
                    <span className="block text-gradient bg-linear-to-r from-white to-primary-200 bg-clip-text text-transparent">
                      {slide.subtitle}
                    </span>
                  </h1>
                  <p className="text-sm md:text-base lg:text-2xl text-gray-200 mb-5 lg:mb-8 leading-relaxed">
                    {slide.description}
                  </p>

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap gap-3 lg:gap-4">
                    <Link
                      href={slide.ctaPrimary.href}
                      className="inline-flex items-center gap-2 lg:gap-3 px-5 py-3 lg:px-8 lg:py-4 bg-gradient-success rounded-lg lg:rounded-xl text-sm lg:text-base font-bold text-white shadow-2xl hover:shadow-primary-500/50 transition-all hover:scale-105 active:scale-95"
                    >
                      <Calendar className="h-4 w-4 lg:h-5 lg:w-5" />
                      {slide.ctaPrimary.text}
                    </Link>
                    {slide.ctaSecondary && (
                      <Link
                        href={slide.ctaSecondary.href}
                        className="inline-flex items-center gap-2 lg:gap-3 px-5 py-3 lg:px-8 lg:py-4 bg-white/10 backdrop-blur-md border-2 border-white/30 rounded-lg lg:rounded-xl text-sm lg:text-base font-bold text-white hover:bg-white/20 transition-all hover:scale-105"
                      >
                        {slide.ctaSecondary.text}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows - Desktop Only */}
      <button
        onClick={prevSlide}
        className="hidden lg:flex absolute left-4 xl:left-8 top-1/2 -translate-y-1/2 z-10 h-14 w-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 items-center justify-center text-white hover:bg-white/20 transition-all hover:scale-110 active:scale-95"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-7 w-7" />
      </button>
      <button
        onClick={nextSlide}
        className="hidden lg:flex absolute right-4 xl:right-8 top-1/2 -translate-y-1/2 z-10 h-14 w-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 items-center justify-center text-white hover:bg-white/20 transition-all hover:scale-110 active:scale-95"
        aria-label="Next slide"
      >
        <ChevronRight className="h-7 w-7" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all ${
              index === currentSlide
                ? 'w-12 h-2 bg-white'
                : 'w-2 h-2 bg-white/50 hover:bg-white/75'
            } rounded-full`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}