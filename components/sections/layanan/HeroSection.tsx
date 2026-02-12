import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function HeroSection() {
    return (
        <section className="relative h-125 flex items-center overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1920&q=80)',
                  }}
                >
                  <div className="absolute inset-0 bg-linear-to-r from-success-900/95 via-success-800/85 to-success-700/70"></div>
                </div>
        
                <div className="relative container mx-auto px-4">
                  <div className="max-w-3xl">
                    <nav className="flex items-center gap-2 text-sm text-white/80 mb-6">
                      <Link href="/" className="hover:text-white transition-colors">
                        Beranda
                      </Link>
                      <ChevronRight className="h-4 w-4" />
                      <span className="text-white font-semibold">Layanan & Fasilitas</span>
                    </nav>
        
                    <h1 className="text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
                      Layanan & Fasilitas
                    </h1>
        
                    <p className="text-2xl lg:text-3xl text-white/95 font-semibold leading-relaxed">
                      Pelayanan Kesehatan Komprehensif dengan Fasilitas Modern
                    </p>
        
                    <div className="mt-8 h-1 w-24 bg-white/50 rounded-full"></div>
                  </div>
                </div>
        
                <div className="absolute bottom-0 left-0 right-0">
                  <svg className="w-full h-16 text-white" viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    <path d="M0 48H1440V0C1440 0 1080 48 720 48C360 48 0 0 0 0V48Z" fill="currentColor"/>
                  </svg>
                </div>
              </section>
    );
}