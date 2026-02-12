'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Search, Calendar, MapPin, Stethoscope, ChevronRight, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  image: string;
  education: string;
  schedule: string[];
  location: string;
}

export default function FindDoctor() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('Semua');
  const [showResults, setShowResults] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Data dummy dokter - nanti ganti dengan API
  const doctors: Doctor[] = [
    {
      id: 1,
      name: 'dr. Ahmad Fauzi, Sp.PD',
      specialty: 'Penyakit Dalam',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80',
      education: 'Universitas Indonesia',
      schedule: ['Senin', 'Rabu', 'Jumat'],
      location: 'Poliklinik Lantai 2',
    },
    {
      id: 2,
      name: 'dr. Siti Aminah, Sp.A',
      specialty: 'Anak',
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80',
      education: 'Universitas Gadjah Mada',
      schedule: ['Selasa', 'Kamis', 'Sabtu'],
      location: 'Poliklinik Anak',
    },
    {
      id: 3,
      name: 'dr. Budi Santoso, Sp.OG',
      specialty: 'Kandungan',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80',
      education: 'Universitas Airlangga',
      schedule: ['Senin', 'Rabu', 'Jumat'],
      location: 'Poliklinik Kandungan',
    },
    {
      id: 4,
      name: 'dr. Dewi Lestari, Sp.JP',
      specialty: 'Jantung',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80',
      education: 'Universitas Padjadjaran',
      schedule: ['Selasa', 'Kamis'],
      location: 'Poliklinik Jantung',
    },
    {
      id: 5,
      name: 'dr. Rahmat Hidayat, Sp.B',
      specialty: 'Bedah',
      image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80',
      education: 'Universitas Indonesia',
      schedule: ['Senin', 'Rabu', 'Jumat'],
      location: 'Poliklinik Bedah',
    },
    {
      id: 6,
      name: 'dr. Maya Kusuma, Sp.M',
      specialty: 'Mata',
      image: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=400&q=80',
      education: 'Universitas Hasanuddin',
      schedule: ['Selasa', 'Kamis', 'Sabtu'],
      location: 'Poliklinik Mata',
    },
    {
      id: 7,
      name: 'dr. Andi Pratama, Sp.PD',
      specialty: 'Penyakit Dalam',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80',
      education: 'Universitas Brawijaya',
      schedule: ['Selasa', 'Kamis'],
      location: 'Poliklinik Lantai 2',
    },
    {
      id: 8,
      name: 'dr. Rina Wulandari, Sp.KK',
      specialty: 'Kulit & Kelamin',
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80',
      education: 'Universitas Diponegoro',
      schedule: ['Senin', 'Rabu', 'Jumat'],
      location: 'Poliklinik Kulit',
    },
  ];

  const specialties = ['Semua', 'Penyakit Dalam', 'Anak', 'Kandungan', 'Jantung', 'Bedah', 'Mata', 'Kulit & Kelamin'];

  // Filter doctors berdasarkan search & specialty
  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = searchQuery.length >= 2 && (
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const matchesSpecialty = selectedSpecialty === 'Semua' || doctor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  // Close dropdown ketika klik di luar
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
        setIsFocused(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle search input
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    setShowResults(value.length >= 2);
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery('');
    setShowResults(false);
  };

  // Navigate to doctor detail
  const handleDoctorClick = (doctorId: number) => {
    router.push(`/dokter/${doctorId}`);
    setShowResults(false);
    setSearchQuery('');
  };

  return (
    <section className="pt-2 pb-8 lg:pt-4 lg:pb-12 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="inline-block px-4 py-2 bg-success-100 text-success-700 rounded-full text-sm font-semibold mb-4">
            Tim Medis Kami
          </span>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Cari{' '}
            <span className="text-gradient">
              Dokter Spesialis
            </span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Temukan dokter spesialis berpengalaman sesuai kebutuhan kesehatan Anda
          </p>
        </div>

        {/* Search & Filter Box */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-soft rounded-2xl p-6 shadow-lg border-2 border-success-100">
            {/* Search Bar with Autocomplete */}
            <div ref={searchRef} className="relative mb-6">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10">
                <Search className="h-5 w-5" />
              </div>
              <input
                type="text"
                placeholder="Ketik minimal 2 karakter untuk mencari dokter atau spesialisasi..."
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => {
                  setIsFocused(true);
                  if (searchQuery.length >= 2) setShowResults(true);
                }}
                className={`w-full pl-12 pr-12 py-4 bg-white border-2 rounded-xl font-medium text-gray-900 placeholder:text-gray-400 focus:outline-none transition-all ${
                  isFocused
                    ? 'border-success-400 ring-4 ring-success-100'
                    : 'border-gray-200'
                }`}
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors z-10"
                >
                  <X className="h-5 w-5" />
                </button>
              )}

              {/* Autocomplete Dropdown */}
              {showResults && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border-2 border-success-200 max-h-96 overflow-y-auto z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  {filteredDoctors.length > 0 ? (
                    <div className="p-2">
                      {filteredDoctors.map((doctor) => (
                        <button
                          key={doctor.id}
                          onClick={() => handleDoctorClick(doctor.id)}
                          className="w-full flex items-center gap-4 p-4 rounded-lg hover:bg-success-50 transition-all group text-left"
                        >
                          {/* Doctor Image */}
                          <div className="shrink-0 h-16 w-16 rounded-xl overflow-hidden bg-linear-to-br from-success-100 to-blue-100">
                            <img
                              src={doctor.image}
                              alt={doctor.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>

                          {/* Doctor Info */}
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-gray-900 mb-1 group-hover:text-success-700 transition-colors truncate">
                              {doctor.name}
                            </h4>
                            <p className="text-sm text-success-600 font-semibold mb-1">
                              {doctor.specialty}
                            </p>
                            <div className="flex items-center gap-3 text-xs text-gray-600">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5" />
                                {doctor.schedule.slice(0, 2).join(', ')}
                                {doctor.schedule.length > 2 && '...'}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3.5 w-3.5" />
                                {doctor.location}
                              </span>
                            </div>
                          </div>

                          {/* Arrow Icon */}
                          <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-success-600 group-hover:translate-x-1 transition-all shrink-0" />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center">
                      <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-gray-100 mb-3">
                        <Search className="h-8 w-8 text-gray-400" />
                      </div>
                      <p className="font-semibold text-gray-900 mb-1">Dokter Tidak Ditemukan</p>
                      <p className="text-sm text-gray-600">Coba kata kunci lain atau ubah filter</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Specialty Filter Pills */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-3">Filter Spesialisasi:</p>
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {specialties.map((specialty) => (
                  <button
                    key={specialty}
                    onClick={() => setSelectedSpecialty(specialty)}
                    className={`shrink-0 px-6 py-2.5 rounded-xl font-semibold transition-all ${
                      selectedSpecialty === specialty
                        ? 'bg-gradient-success text-white shadow-lg scale-105'
                        : 'bg-white text-gray-700 hover:bg-success-50 border-2 border-gray-200'
                    }`}
                  >
                    {specialty}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Search Hint */}
          {!searchQuery && (
            <p className="text-center text-sm text-gray-500 mt-4">
              💡 <span className="font-medium">Tips:</span> Ketik minimal 2 huruf untuk mulai mencari dokter
            </p>
          )}
        </div>
      </div>
    </section>
  );
}