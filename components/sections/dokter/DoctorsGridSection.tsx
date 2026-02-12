'use client';

import { useState, useMemo } from 'react';
import DoctorCard from './DoctorCard';
import FilterSection from './FilterSection';

const doctorsData = [
  {
    id: 'd1',
    name: 'dr. Ahmad Fauzi, Sp.JP',
    slug: 'dr-ahmad-fauzi-sp-jp',
    specialist: 'Spesialis Jantung dan Pembuluh Darah',
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80',
    practiceDays: ['Senin', 'Rabu', 'Jumat']
  },
  {
    id: 'd2',
    name: 'dr. Siti Aminah, Sp.JP, FIHA',
    slug: 'dr-siti-aminah-sp-jp-fiha',
    specialist: 'Spesialis Jantung dan Pembuluh Darah',
    photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&q=80',
    practiceDays: ['Selasa', 'Kamis', 'Sabtu']
  },
  {
    id: 'd3',
    name: 'dr. Budi Santoso, Sp.A',
    slug: 'dr-budi-santoso-sp-a',
    specialist: 'Spesialis Anak',
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80',
    practiceDays: ['Senin', 'Rabu', 'Jumat']
  },
  {
    id: 'd4',
    name: 'dr. Rina Wijaya, Sp.A, M.Kes',
    slug: 'dr-rina-wijaya-sp-a-m-kes',
    specialist: 'Spesialis Anak',
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80',
    practiceDays: ['Selasa', 'Kamis', 'Sabtu']
  },
  {
    id: 'd5',
    name: 'dr. Hendra Kusuma, Sp.A',
    slug: 'dr-hendra-kusuma-sp-a',
    specialist: 'Spesialis Anak',
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=800&q=80',
    practiceDays: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']
  },
  {
    id: 'd6',
    name: 'dr. Teguh Prasetyo, Sp.OT',
    slug: 'dr-teguh-prasetyo-sp-ot',
    specialist: 'Spesialis Ortopedi dan Traumatologi',
    photo: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&q=80',
    practiceDays: ['Rabu', 'Jumat']
  },
  {
    id: 'd7',
    name: 'dr. Dewi Lestari, Sp.M',
    slug: 'dr-dewi-lestari-sp-m',
    specialist: 'Spesialis Mata',
    photo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&q=80',
    practiceDays: ['Senin', 'Kamis']
  },
  {
    id: 'd8',
    name: 'dr. Arief Budiman, Sp.M, M.Sc',
    slug: 'dr-arief-budiman-sp-m-m-sc',
    specialist: 'Spesialis Mata',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80',
    practiceDays: ['Selasa', 'Jumat', 'Sabtu']
  },
  {
    id: 'd9',
    name: 'dr. Fahmi Rahman, Sp.N',
    slug: 'dr-fahmi-rahman-sp-n',
    specialist: 'Spesialis Neurologi',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80',
    practiceDays: ['Senin', 'Rabu', 'Jumat']
  },
  {
    id: 'd10',
    name: 'dr. Maya Sari, Sp.PD, FINASIM',
    slug: 'dr-maya-sari-sp-pd-finasim',
    specialist: 'Spesialis Penyakit Dalam',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
    practiceDays: ['Selasa', 'Kamis']
  },
  {
    id: 'd11',
    name: 'dr. Rizki Firmansyah, Sp.PD',
    slug: 'dr-rizki-firmansyah-sp-pd',
    specialist: 'Spesialis Penyakit Dalam',
    photo: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=800&q=80',
    practiceDays: ['Senin', 'Rabu', 'Sabtu']
  },
  {
    id: 'd12',
    name: 'dr. Lina Marlina, Sp.OG',
    slug: 'dr-lina-marlina-sp-og',
    specialist: 'Spesialis Kebidanan dan Kandungan',
    photo: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=800&q=80',
    practiceDays: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
  },
  {
    id: 'd13',
    name: 'dr. Ratna Wijayanti, Sp.OG, M.Kes',
    slug: 'dr-ratna-wijayanti-sp-og-m-kes',
    specialist: 'Spesialis Kebidanan dan Kandungan',
    photo: 'https://images.unsplash.com/photo-1551836022-4c4c79ecde51?w=800&q=80',
    practiceDays: ['Selasa', 'Kamis', 'Sabtu']
  },
  {
    id: 'd14',
    name: 'dr. Hendro Wibowo, Sp.B, FINACS',
    slug: 'dr-hendro-wibowo-sp-b-finacs',
    specialist: 'Spesialis Bedah Umum',
    photo: 'https://images.unsplash.com/photo-1622253694242-abeb37a33e97?w=800&q=80',
    practiceDays: ['Rabu', 'Jumat', 'Sabtu']
  }
];

export default function DoctorsGridSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDay, setSelectedDay] = useState('Semua Hari');
  const [selectedSpecialist, setSelectedSpecialist] = useState('Semua Spesialis');

  const specialists = useMemo(() => {
    const uniqueSpecialists = [...new Set(doctorsData.map(d => d.specialist))];
    return uniqueSpecialists.sort();
  }, []);

  const filteredDoctors = useMemo(() => {
    return doctorsData.filter(doctor => {
      const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesDay = selectedDay === 'Semua Hari' || doctor.practiceDays.includes(selectedDay);
      
      const matchesSpecialist = selectedSpecialist === 'Semua Spesialis' || doctor.specialist === selectedSpecialist;
      
      return matchesSearch && matchesDay && matchesSpecialist;
    });
  }, [searchQuery, selectedDay, selectedSpecialist]);

  return (
    <>
      <FilterSection
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedDay={selectedDay}
        setSelectedDay={setSelectedDay}
        selectedSpecialist={selectedSpecialist}
        setSelectedSpecialist={setSelectedSpecialist}
        specialists={specialists}
      />

      <section className="py-20 bg-linear-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          {/* Result Count */}
          <div className="max-w-6xl mx-auto mb-8">
            <p className="text-gray-600 font-medium">
              Menampilkan <span className="text-success-600 font-bold">{filteredDoctors.length}</span> dokter
              {searchQuery && ` untuk "${searchQuery}"`}
              {selectedDay !== 'Semua Hari' && ` praktik hari ${selectedDay}`}
              {selectedSpecialist !== 'Semua Spesialis' && ` di ${selectedSpecialist}`}
            </p>
          </div>

          {/* Doctors Grid */}
          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-6xl mx-auto">
              {filteredDoctors.map((doctor) => (
                <DoctorCard
                  key={doctor.id}
                  id={doctor.id}
                  name={doctor.name}
                  slug={doctor.slug}
                  specialist={doctor.specialist}
                  photo={doctor.photo}
                  practiceDays={doctor.practiceDays}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-6">
                <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Tidak ada dokter ditemukan</h3>
              <p className="text-gray-600 mb-6">Coba ubah filter atau kata kunci pencarian Anda</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDay('Semua Hari');
                  setSelectedSpecialist('Semua Spesialis');
                }}
                className="px-6 py-3 bg-gradient-success text-white font-semibold rounded-lg hover:shadow-lg transition-all"
              >
                Reset Filter
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}