import { 
  Calendar, 
  Users, 
  Award,
  Heart,
} from 'lucide-react';

export default function ProfileSingkat() {
    return (
        <section className="py-12 md:py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            
            {/* Left: Image - Hidden on mobile, shown on lg+ */}
            <div className="relative order-2 lg:order-1 hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80"
                  alt="RSU Nirwana Banjarbaru"
                  className="w-full h-125 object-cover"
                />
                <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-extrabold text-success-600 mb-1">10+</div>
                      <div className="text-sm text-gray-600 font-semibold">Tahun Melayani</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-extrabold text-success-600 mb-1">15+</div>
                      <div className="text-sm text-gray-600 font-semibold">Dokter Spesialis</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-success rounded-full opacity-20 blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-40 h-40 bg-gradient-accent rounded-full opacity-20 blur-3xl"></div>
            </div>

            {/* Right: Content */}
            <div className="order-1 lg:order-2">
              <span className="inline-block px-4 py-2 bg-success-100 text-success-700 rounded-full text-sm font-semibold mb-4 md:mb-6">
                Profil Rumah Sakit
              </span>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4 md:mb-6 leading-tight">
                Rumah Sakit Umum{' '}
                <span className="text-gradient">
                  Nirwana Banjarbaru
                </span>
              </h2>

              {/* Stats - Mobile only (inline, compact) */}
              <div className="lg:hidden flex items-center gap-6 mb-6 pb-6 border-b border-gray-200">
                <div>
                  <div className="text-2xl font-extrabold text-success-600">10+</div>
                  <div className="text-xs text-gray-600">Tahun Melayani</div>
                </div>
                <div className="h-10 w-px bg-gray-300"></div>
                <div>
                  <div className="text-2xl font-extrabold text-success-600">15+</div>
                  <div className="text-xs text-gray-600">Dokter Spesialis</div>
                </div>
              </div>

              <div className="space-y-4 md:space-y-6 text-base md:text-lg text-gray-700 leading-relaxed">
                <p>
                  Rumah Sakit Umum Nirwana Banjarbaru adalah rumah sakit swasta yang telah berdiri sejak lebih dari 10 tahun lalu dengan komitmen penuh untuk memberikan pelayanan kesehatan terbaik bagi masyarakat Kalimantan Selatan.
                </p>

                <p>
                  Dengan didukung oleh lebih dari 50 dokter spesialis berpengalaman, tenaga medis profesional, serta fasilitas medis modern yang lengkap, kami terus berupaya menjadi rumah sakit pilihan utama yang terpercaya untuk perawatan kesehatan Anda dan keluarga.
                </p>

                <p className="hidden md:block">
                  Kami percaya bahwa setiap pasien adalah prioritas kami. Dengan semangat <strong className="text-success-700">"Melayani Pasien Adalah Ibadah Bagi Kami"</strong>, kami berkomitmen untuk memberikan pelayanan yang ramah, profesional, dan penuh dedikasi demi kesembuhan dan kenyamanan setiap pasien.
                </p>
              </div>

              {/* Highlight Points */}
              <div className="mt-6 md:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                <div className="flex items-start gap-3 p-3 md:p-4 bg-gradient-soft rounded-xl border-2 border-success-100">
                  <div className="shrink-0 h-10 w-10 md:h-12 md:w-12 rounded-lg bg-gradient-success flex items-center justify-center">
                    <Calendar className="h-5 w-5 md:h-6 md:w-6 text-white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm md:text-base mb-0.5 md:mb-1">Berdiri Sejak 2015</h4>
                    <p className="text-xs md:text-sm text-gray-600">Pengalaman 10 tahun</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 md:p-4 bg-gradient-soft rounded-xl border-2 border-success-100">
                  <div className="shrink-0 h-10 w-10 md:h-12 md:w-12 rounded-lg bg-gradient-success flex items-center justify-center">
                    <Award className="h-5 w-5 md:h-6 md:w-6 text-white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm md:text-base mb-0.5 md:mb-1">Terakreditasi KARS</h4>
                    <p className="text-xs md:text-sm text-gray-600">Standar nasional</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 md:p-4 bg-gradient-soft rounded-xl border-2 border-success-100">
                  <div className="shrink-0 h-10 w-10 md:h-12 md:w-12 rounded-lg bg-gradient-success flex items-center justify-center">
                    <Users className="h-5 w-5 md:h-6 md:w-6 text-white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm md:text-base mb-0.5 md:mb-1">Tim Medis Ahli</h4>
                    <p className="text-xs md:text-sm text-gray-600">Dokter berpengalaman</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 md:p-4 bg-gradient-soft rounded-xl border-2 border-success-100">
                  <div className="shrink-0 h-10 w-10 md:h-12 md:w-12 rounded-lg bg-gradient-success flex items-center justify-center">
                    <Heart className="h-5 w-5 md:h-6 md:w-6 text-white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm md:text-base mb-0.5 md:mb-1">Pelayanan 24/7</h4>
                    <p className="text-xs md:text-sm text-gray-600">IGD siap setiap saat</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
}