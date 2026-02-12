import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Zap, Stethoscope, Bed, ClipboardList, TestTube } from 'lucide-react';
import ServiceHero from '@/components/sections/layanan-unggulan/ServiceHero';
import ServiceSidebar from '@/components/sections/layanan-unggulan/ServiceSidebar';
import ServiceContent from '@/components/sections/layanan-unggulan/ServiceContent';

const servicesData = [
  {
    id: 1,
    title: 'Instalasi Gawat Darurat',
    slug: 'igd-24-jam',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1920&q=80',
    gradient: 'from-success-900/95 via-success-800/85 to-success-700/70',
    description: [
      'Instalasi Gawat Darurat (IGD) RSU Nirwana Banjarbaru melayani kasus darurat medis 24 jam setiap hari tanpa henti. Dengan tim dokter dan perawat terlatih yang selalu siaga, kami siap memberikan pertolongan pertama dan penanganan medis segera untuk kondisi gawat darurat.',
      'Dilengkapi dengan peralatan medis modern seperti defibrilator, ventilator, dan monitoring vital signs terkini, IGD kami mampu menangani berbagai kasus darurat mulai dari kecelakaan, serangan jantung, stroke, hingga kondisi kritis lainnya. Ambulance kami standby 24 jam untuk menjemput pasien yang membutuhkan.',
      'Kami berkomitmen memberikan pelayanan cepat, tepat, dan profesional untuk menyelamatkan nyawa pasien. Ruang observasi yang nyaman juga tersedia untuk pemantauan kondisi pasien sebelum tindakan lanjutan atau rujukan ke ruang rawat inap.',
    ],
  },
  {
    id: 2,
    title: 'Rawat Jalan',
    slug: 'rawat-jalan',
    icon: Stethoscope,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&q=80',
    gradient: 'from-success-900/95 via-success-800/85 to-success-700/70',
    description: [
      'Layanan Rawat Jalan RSU Nirwana menyediakan pelayanan poliklinik spesialis yang lengkap dengan jadwal praktek yang fleksibel. Kami memiliki lebih dari 50 dokter spesialis berpengalaman di berbagai bidang untuk memenuhi kebutuhan kesehatan Anda dan keluarga.',
      'Fasilitas poliklinik kami dilengkapi dengan ruang tunggu yang nyaman, sistem antrian digital, dan peralatan pemeriksaan modern. Setiap poliklinik dirancang untuk memberikan kenyamanan maksimal dan privasi pasien selama konsultasi dengan dokter.',
      'Proses pendaftaran dapat dilakukan secara langsung maupun melalui sistem reservasi online untuk kemudahan Anda. Kami juga menerima pembayaran dengan BPJS Kesehatan dan berbagai asuransi swasta untuk meringankan biaya perawatan kesehatan Anda.',
    ],
  },
  {
    id: 3,
    title: 'Rawat Inap',
    slug: 'rawat-inap',
    icon: Bed,
    image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1920&q=80',
    gradient: 'from-success-900/95 via-success-800/85 to-success-700/70',
    description: [
      'Ruang Rawat Inap RSU Nirwana dirancang untuk memberikan kenyamanan maksimal bagi pasien selama masa perawatan. Kami menyediakan berbagai pilihan kelas perawatan mulai dari VIP, Kelas 1, Kelas 2, hingga Kelas 3 yang dapat disesuaikan dengan kebutuhan dan anggaran Anda.',
      'Setiap kamar dilengkapi dengan tempat tidur berkualitas, AC, televisi, kamar mandi dalam, dan fasilitas pendukung lainnya. Untuk kelas VIP, tersedia sofa untuk penunggu, kulkas mini, dan ruangan yang lebih luas untuk kenyamanan pasien dan keluarga.',
      'Tim perawat profesional kami siaga 24 jam untuk memantau dan merawat pasien dengan penuh perhatian. Sistem nurse call memudahkan pasien untuk meminta bantuan kapan saja. Makanan bergizi sesuai anjuran dokter juga disediakan tiga kali sehari untuk mendukung proses pemulihan pasien.',
    ],
  },
  {
    id: 4,
    title: 'Medical Check Up',
    slug: 'medical-check-up',
    icon: ClipboardList,
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&q=80',
    gradient: 'from-success-900/95 via-success-800/85 to-success-700/70',
    description: [
      'Medical Check Up (MCU) merupakan investasi kesehatan terbaik untuk mendeteksi dini berbagai penyakit sebelum menjadi serius. RSU Nirwana menyediakan berbagai paket MCU yang komprehensif dan dapat disesuaikan dengan usia, jenis kelamin, dan riwayat kesehatan Anda.',
      'Paket MCU kami mencakup pemeriksaan fisik lengkap, tes laboratorium darah dan urine, foto rontgen thorax, EKG, USG, serta konsultasi dengan dokter spesialis. Hasil pemeriksaan akan dijelaskan secara detail oleh dokter beserta rekomendasi untuk menjaga kesehatan Anda.',
      'Kami menawarkan harga paket MCU yang terjangkau dengan fasilitas pemeriksaan yang modern dan nyaman. Tersedia juga paket khusus untuk pra-nikah, pra-employment, skrining jantung, dan paket eksekutif. Jadwalkan MCU Anda sekarang untuk hidup lebih sehat dan berkualitas.',
    ],
  },
  {
    id: 5,
    title: 'Laboratorium',
    slug: 'laboratorium',
    icon: TestTube,
    image: 'https://images.unsplash.com/photo-1579165466741-7f35e4755660?w=1920&q=80',
    gradient: 'from-success-900/95 via-success-800/85 to-success-700/70',
    description: [
      'Laboratorium RSU Nirwana dilengkapi dengan peralatan canggih dan modern untuk mendukung diagnosis penyakit secara akurat dan cepat. Kami melayani berbagai jenis pemeriksaan laboratorium mulai dari hematologi, kimia klinik, imunologi, mikrobiologi, hingga pemeriksaan khusus lainnya.',
      'Tim analis kesehatan kami yang berpengalaman dan terlatih menjamin akurasi hasil pemeriksaan dengan standar quality control yang ketat. Proses pengambilan sampel dilakukan dengan prosedur yang aman dan nyaman bagi pasien, serta hasil pemeriksaan dapat diambil sesuai jadwal yang telah ditentukan.',
      'Kami juga menyediakan layanan home service untuk pengambilan sampel di rumah bagi pasien yang membutuhkan. Hasil laboratorium dapat diakses secara online untuk kemudahan pasien. Konsultasi hasil lab dengan dokter spesialis juga tersedia untuk interpretasi yang lebih mendalam.',
    ],
  },
];

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = servicesData.find((s) => s.slug === params.slug);
  
  if (!service) {
    return {
      title: 'Layanan Tidak Ditemukan',
    };
  }

  return {
    title: service.title,
    description: service.description[0],
    openGraph: {
      title: `${service.title} - RSU Nirwana Banjarbaru`,
      description: service.description[0],
      images: [service.image],
    },
  };
}

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function LayananDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData.find(s => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <main>
      <ServiceHero 
        title={service.title}
        image={service.image}
        gradient={service.gradient}
        icon={service.icon}
      />

      <section className="py-12 lg:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-8">

            {/* Main Content */}
            <div className="lg:col-span-8">
              <ServiceContent description={service.description} />
            </div>
            {/* Sidebar */}
            <div className="lg:col-span-4">
              <ServiceSidebar 
                services={servicesData}
                currentSlug={slug}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}