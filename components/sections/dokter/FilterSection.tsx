'use client';

import { Search } from 'lucide-react';

interface FilterSectionProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  selectedDay: string;
  setSelectedDay: (value: string) => void;
  selectedSpecialist: string;
  setSelectedSpecialist: (value: string) => void;
  specialists: string[];
}

const DAYS = [
  'Semua Hari',
  'Senin',
  'Selasa', 
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
  'Minggu'
];

export default function FilterSection({
  searchQuery,
  setSearchQuery,
  selectedDay,
  setSelectedDay,
  selectedSpecialist,
  setSelectedSpecialist,
  specialists
}: FilterSectionProps) {
  return (
    <section className="py-12 bg-white border-b-2 border-gray-100">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Title */}
          <div className="text-center mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
              Filter Dokter
            </h2>
            <p className="text-gray-600">
              Cari dokter berdasarkan nama, hari praktik, atau spesialisasi
            </p>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" strokeWidth={2.5} />
              <input
                type="text"
                placeholder="Cari nama dokter..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-success-500 focus:ring-2 focus:ring-success-200 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
              />
            </div>

            {/* Day Picker */}
            <div className="relative">
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-success-500 focus:ring-2 focus:ring-success-200 outline-none transition-all font-medium text-gray-900 appearance-none bg-white cursor-pointer"
              >
                {DAYS.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Specialist Picker */}
            <div className="relative">
              <select
                value={selectedSpecialist}
                onChange={(e) => setSelectedSpecialist(e.target.value)}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-success-500 focus:ring-2 focus:ring-success-200 outline-none transition-all font-medium text-gray-900 appearance-none bg-white cursor-pointer"
              >
                <option value="Semua Spesialis">Semua Spesialis</option>
                {specialists.map((specialist) => (
                  <option key={specialist} value={specialist}>
                    {specialist}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}