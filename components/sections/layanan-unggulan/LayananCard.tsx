import Link from 'next/link';
import { Zap, Stethoscope, Bed, ClipboardList, TestTube, ArrowRight } from 'lucide-react';

interface Service {
  id: number;
  title: string;
  slug: string;
  description: string;
  icon: React.ElementType;
  image: string;
  gradient: string;
  badge?: string;
}

export default function LayananCard() {
    const services: Service[] = [
        {
        id: 1,
        title: 'Instalasi Gawat Darurat',
        slug: 'igd-24-jam',
        description: 'Layanan gawat darurat 24/7 dengan tim medis siaga dan ambulance standby untuk penanganan kasus darurat',
        icon: Zap,
        image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80',
        gradient: 'from-red-500 to-orange-500',
        badge: 'BUKA 24 JAM',
        },
        {
        id: 2,
        title: 'Rawat Jalan',
        slug: 'rawat-jalan',
        description: 'Pelayanan poliklinik spesialis dengan dokter berpengalaman dan fasilitas modern untuk konsultasi kesehatan',
        icon: Stethoscope,
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
        gradient: 'from-blue-500 to-cyan-500',
        },
        {
        id: 3,
        title: 'Rawat Inap',
        slug: 'rawat-inap',
        description: 'Ruang perawatan nyaman dengan berbagai kelas (VIP, Kelas 1, 2, 3) dilengkapi fasilitas lengkap',
        icon: Bed,
        image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80',
        gradient: 'from-green-500 to-emerald-500',
        },
        {
        id: 4,
        title: 'Medical Check Up',
        slug: 'medical-check-up',
        description: 'Paket pemeriksaan kesehatan menyeluruh untuk deteksi dini penyakit dengan harga terjangkau',
        icon: ClipboardList,
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
        gradient: 'from-purple-500 to-pink-500',
        },
        {
        id: 5,
        title: 'Laboratorium',
        slug: 'laboratorium',
        description: 'Pemeriksaan laboratorium lengkap dengan peralatan modern dan hasil akurat untuk mendukung diagnosis',
        icon: TestTube,
        image: 'https://images.unsplash.com/photo-1579165466741-7f35e4755660?w=800&q=80',
        gradient: 'from-indigo-500 to-blue-500',
        },
    ];

    return (
        <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4">
          {/* Grid: 2 kolom di mobile, 2 kolom di tablet, 3 kolom di desktop */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.id}
                  href={`/layanan-unggulan/${service.slug}`}
                  className="group"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                  }}
                >
                  <article className="h-full bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 group-hover:border-success-200">
                    {/* Image */}
                    <div className="relative h-40 sm:h-48 lg:h-56 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Gradient Overlay */}
                      <div className={`absolute inset-0 bg-linear-to-br ${service.gradient} opacity-60 group-hover:opacity-40 transition-opacity`}></div>

                      {/* Badge */}
                      {service.badge && (
                        <div className="absolute top-3 right-3">
                          <span className="px-2 py-1 sm:px-3 sm:py-1.5 bg-red-500 text-white text-[10px] sm:text-xs font-bold rounded-full shadow-lg animate-pulse">
                            {service.badge}
                          </span>
                        </div>
                      )}

                      {/* Icon */}
                      <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4">
                        <div className={`h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                          <Icon className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-white" strokeWidth={2.5} />
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4 sm:p-5 lg:p-6">
                      <h3 className="text-base sm:text-lg lg:text-2xl font-bold text-gray-900 mb-2 lg:mb-3 group-hover:text-success-700 transition-colors line-clamp-2">
                        {service.title}
                      </h3>
                      
                      <p className="text-xs sm:text-sm lg:text-base text-gray-600 leading-relaxed mb-3 lg:mb-4 line-clamp-2 sm:line-clamp-3">
                        {service.description}
                      </p>

                      {/* Read More */}
                      <div className="flex items-center gap-1.5 sm:gap-2 text-success-600 font-semibold text-xs sm:text-sm lg:text-base group-hover:gap-3 transition-all">
                        <span>Lihat Detail</span>
                        <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    );
}