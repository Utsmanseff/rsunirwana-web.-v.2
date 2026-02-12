import { 
  Phone,
  MessageCircle
} from 'lucide-react';

export default function Contact () {
    return (
        <section className="py-12 lg:py-16 bg-linear-to-br from-success-600 via-success-500 to-success-700">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center text-white">
            <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-white/20 backdrop-blur-sm mb-5">
              <MessageCircle className="h-7 w-7 text-white" strokeWidth={2.5} />
            </div>

            <h2 className="text-2xl lg:text-3xl font-bold mb-3 leading-tight">
              Ada Pertanyaan atau Butuh Bantuan?
            </h2>

            <p className="text-base lg:text-lg text-white/90 mb-6 leading-relaxed">
              Tim kami siap melayani Anda. Hubungi kami untuk konsultasi atau informasi layanan.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
              <a
                href="https://wa.me/6282150841882"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-white text-success-700 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={2.5} />
                <span className="text-sm lg:text-base">Chat via WhatsApp</span>
              </a>

              <a
                href="tel:+625116749272"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white rounded-lg font-semibold hover:bg-white/20 transition-all hover:scale-105 active:scale-95"
              >
                <Phone className="h-5 w-5" strokeWidth={2.5} />
                <span className="text-sm lg:text-base">(0511) 674 9272</span>
              </a>
            </div>

            <p className="mt-5 text-xs lg:text-sm text-white/70">
              Kami tersedia setiap hari untuk membantu Anda
            </p>
          </div>
        </div>
      </section>
    );
}