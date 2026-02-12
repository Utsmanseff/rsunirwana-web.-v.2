import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface DoctorDetailHeroProps {
  name: string;
  specialist: string;
  photo: string;
}

export default function DoctorDetailHero({ name, specialist, photo }: DoctorDetailHeroProps) {
  return (
    <section className="relative py-8 md:py-12 bg-linear-to-br from-success-50 to-white">
      <div className="container mx-auto px-4">
        {/* Breadcrumb - Hide on mobile, show on tablet+ */}
        <nav className="hidden md:flex items-center gap-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-success-600 transition-colors">
            Beranda
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/dokter" className="hover:text-success-600 transition-colors">
            Cari Dokter
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900 font-semibold truncate max-w-50">{name}</span>
        </nav>

        {/* Content - Centered */}
        <div className="max-w-3xl mx-auto text-center">
          {/* Photo */}
          <div className="mb-4 md:mb-6">
            <img
              src={photo}
              alt={name}
              className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-2xl object-cover shadow-lg border-4 border-white mx-auto"
            />
          </div>

          {/* Info */}
          <div className="px-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 leading-tight">
              {name}
            </h1>
            <p className="text-base sm:text-lg text-success-600 font-semibold">
              {specialist}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}