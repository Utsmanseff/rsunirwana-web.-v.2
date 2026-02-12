import Link from 'next/link';
import { ChevronRight, LucideIcon } from 'lucide-react';

interface ServiceHeroProps {
  title: string;
  image: string;
  gradient: string;
  icon: LucideIcon;
}

export default function ServiceHero({ title, image, gradient, icon: Icon }: ServiceHeroProps) {
  return (
    <section className="relative h-96 lg:h-112.5 flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${image})`,
        }}
      >
        <div className={`absolute inset-0 bg-linear-to-r ${gradient}`}></div>
      </div>

      <div className="relative container mx-auto px-4">
        <div className="max-w-3xl">
          <nav className="flex items-center gap-2 text-sm text-white/80 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Beranda
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/layanan-unggulan" className="hover:text-white transition-colors">
              Layanan Unggulan
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white font-semibold">{title}</span>
          </nav>

          <div className="mb-6">
            <div className="inline-flex h-16 w-16 lg:h-20 lg:w-20 rounded-2xl bg-white/20 backdrop-blur-md border-2 border-white/30 items-center justify-center">
              <Icon className="h-8 w-8 lg:h-10 lg:w-10 text-white" strokeWidth={2.5} />
            </div>
          </div>

          <h1 className="text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
            {title}
          </h1>

          <div className="h-1 w-20 bg-white/50 rounded-full"></div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-12 lg:h-16 text-white" viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 48H1440V0C1440 0 1080 48 720 48C360 48 0 0 0 0V48Z" fill="currentColor"/>
        </svg>
      </div>
    </section>
  );
}