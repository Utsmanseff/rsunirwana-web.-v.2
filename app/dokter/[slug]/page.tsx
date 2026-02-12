import { notFound } from 'next/navigation';
import DoctorDetailHero from '@/components/sections/dokter/DoctorDetailHero';
import DoctorProfileSection from '@/components/sections/dokter/DoctorProfileSection';
import DoctorScheduleSection from '@/components/sections/dokter/DoctorScheduleSection';

const doctorsDetailData: Record<string, any> = {
  'dr-ahmad-fauzi-sp-jp': {
    name: 'dr. Ahmad Fauzi, Sp.JP',
    specialist: 'Spesialis Jantung dan Pembuluh Darah',
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80',
    bio: 'dr. Ahmad Fauzi adalah dokter spesialis jantung dan pembuluh darah yang telah berpengalaman lebih dari 15 tahun dalam menangani berbagai kasus penyakit kardiovaskular. Beliau memiliki keahlian khusus dalam diagnosis dan penanganan penyakit jantung koroner, gagal jantung, dan aritmia.',
    education: [
      'Sarjana Kedokteran, Universitas Indonesia (2005)',
      'Spesialis Jantung dan Pembuluh Darah, FKUI Jakarta (2010)',
      'Fellowship Interventional Cardiology, National Heart Centre Singapore (2012)'
    ],
    experience: [
      'Dokter Spesialis Jantung di RSU Nirwana Banjarbaru (2013 - Sekarang)',
      'Konsultan Kardiologi di Rumah Sakit Umum Pusat Banjarmasin (2010 - 2013)',
      'Anggota Perhimpunan Dokter Spesialis Kardiovaskular Indonesia (PERKI)'
    ],
    schedule: [
      { day: 'Senin', time: '08:00 - 12:00', location: 'Poliklinik Jantung Lt.2' },
      { day: 'Rabu', time: '14:00 - 17:00', location: 'Poliklinik Jantung Lt.2' },
      { day: 'Jumat', time: '08:00 - 12:00', location: 'Poliklinik Jantung Lt.2' }
    ]
  },
  'dr-siti-aminah-sp-jp-fiha': {
    name: 'dr. Siti Aminah, Sp.JP, FIHA',
    specialist: 'Spesialis Jantung dan Pembuluh Darah',
    photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&q=80',
    bio: 'dr. Siti Aminah adalah dokter spesialis jantung bersertifikat dengan keahlian dalam ekokardiografi dan manajemen hipertensi. Beliau dikenal dengan pendekatan holistik dalam merawat pasien dengan penyakit kardiovaskular.',
    education: [
      'Sarjana Kedokteran, Universitas Lambung Mangkurat (2006)',
      'Spesialis Jantung dan Pembuluh Darah, Universitas Airlangga (2011)',
      'FIHA (Fellow of Indonesian Heart Association) (2015)'
    ],
    experience: [
      'Dokter Spesialis Jantung di RSU Nirwana Banjarbaru (2012 - Sekarang)',
      'Konsultan Kardiologi Preventif di Klinik Jantung Sehat Banjarmasin (2015 - Sekarang)',
      'Pengurus PERKI Kalimantan Selatan'
    ],
    schedule: [
      { day: 'Selasa', time: '09:00 - 13:00', location: 'Poliklinik Jantung Lt.2' },
      { day: 'Kamis', time: '14:00 - 18:00', location: 'Poliklinik Jantung Lt.2' },
      { day: 'Sabtu', time: '08:00 - 12:00', location: 'Poliklinik Jantung Lt.2' }
    ]
  },
  'dr-budi-santoso-sp-a': {
    name: 'dr. Budi Santoso, Sp.A',
    specialist: 'Spesialis Anak',
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80',
    bio: 'dr. Budi Santoso adalah dokter spesialis anak yang berdedikasi tinggi dalam memberikan perawatan terbaik untuk anak-anak. Beliau memiliki keahlian khusus dalam tumbuh kembang anak, imunisasi, dan penanganan penyakit infeksi pada anak.',
    education: [
      'Sarjana Kedokteran, Universitas Diponegoro (2007)',
      'Spesialis Anak, Universitas Indonesia (2012)',
      'Pelatihan Tumbuh Kembang Anak, IDAI (2014)'
    ],
    experience: [
      'Dokter Spesialis Anak di RSU Nirwana Banjarbaru (2013 - Sekarang)',
      'Anggota Ikatan Dokter Anak Indonesia (IDAI)',
      'Konsultan Tumbuh Kembang di Klinik Anak Sehat (2015 - Sekarang)'
    ],
    schedule: [
      { day: 'Senin', time: '10:00 - 14:00', location: 'Poliklinik Anak Lt.1' },
      { day: 'Rabu', time: '10:00 - 14:00', location: 'Poliklinik Anak Lt.1' },
      { day: 'Jumat', time: '15:00 - 18:00', location: 'Poliklinik Anak Lt.1' }
    ]
  },
  'dr-rina-wijaya-sp-a-m-kes': {
    name: 'dr. Rina Wijaya, Sp.A, M.Kes',
    specialist: 'Spesialis Anak',
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80',
    bio: 'dr. Rina Wijaya adalah dokter spesialis anak dengan minat khusus pada alergi dan imunologi anak. Beliau sangat berpengalaman dalam menangani kasus alergi makanan, asma, dan gangguan sistem kekebalan pada anak.',
    education: [
      'Sarjana Kedokteran, Universitas Padjadjaran (2008)',
      'Spesialis Anak, Universitas Airlangga (2013)',
      'Magister Kesehatan, Universitas Gadjah Mada (2016)'
    ],
    experience: [
      'Dokter Spesialis Anak di RSU Nirwana Banjarbaru (2014 - Sekarang)',
      'Konsultan Alergi Anak di Klinik Alergi Anak Sehat (2016 - Sekarang)',
      'Pengajar di Fakultas Kedokteran Universitas Lambung Mangkurat'
    ],
    schedule: [
      { day: 'Selasa', time: '09:00 - 13:00', location: 'Poliklinik Anak Lt.1' },
      { day: 'Kamis', time: '09:00 - 13:00', location: 'Poliklinik Anak Lt.1' },
      { day: 'Sabtu', time: '10:00 - 14:00', location: 'Poliklinik Anak Lt.1' }
    ]
  },
  'dr-dewi-lestari-sp-m': {
    name: 'dr. Dewi Lestari, Sp.M',
    specialist: 'Spesialis Mata',
    photo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&q=80',
    bio: 'dr. Dewi Lestari adalah dokter spesialis mata yang ahli dalam bedah katarak, penanganan glaukoma, dan gangguan refraksi. Beliau menggunakan teknologi terkini untuk memberikan hasil terbaik bagi pasien.',
    education: [
      'Sarjana Kedokteran, Universitas Indonesia (2009)',
      'Spesialis Mata, Universitas Indonesia (2014)',
      'Fellowship Bedah Katarak, Singapore National Eye Centre (2016)'
    ],
    experience: [
      'Dokter Spesialis Mata di RSU Nirwana Banjarbaru (2015 - Sekarang)',
      'Konsultan Bedah Katarak di Eye Care Centre Banjarmasin (2017 - Sekarang)',
      'Anggota Perhimpunan Dokter Spesialis Mata Indonesia (PERDAMI)'
    ],
    schedule: [
      { day: 'Senin', time: '13:00 - 17:00', location: 'Poliklinik Mata Lt.3' },
      { day: 'Kamis', time: '08:00 - 12:00', location: 'Poliklinik Mata Lt.3' }
    ]
  }
};

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function DoctorDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const doctor = doctorsDetailData[slug];

  if (!doctor) {
    notFound();
  }

  return (
    <main>
      <DoctorDetailHero
        name={doctor.name}
        specialist={doctor.specialist}
        photo={doctor.photo}
      />
      <DoctorProfileSection
        name={doctor.name}
        bio={doctor.bio}
        education={doctor.education}
        experience={doctor.experience}
      />
      <DoctorScheduleSection schedule={doctor.schedule} />
    </main>
  );
}

export function generateStaticParams() {
  return Object.keys(doctorsDetailData).map((slug) => ({
    slug,
  }));
}