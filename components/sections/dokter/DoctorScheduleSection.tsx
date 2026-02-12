import { Calendar, Clock, MapPin } from 'lucide-react';

interface Schedule {
  day: string;
  time: string;
  location: string;
}

interface DoctorScheduleSectionProps {
  schedule: Schedule[];
}

const DAY_ORDER = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

export default function DoctorScheduleSection({ schedule }: DoctorScheduleSectionProps) {
  const sortedSchedule = [...schedule].sort((a, b) => {
    return DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day);
  });

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Title */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Jadwal Praktik
          </h2>

          {/* Schedule Table-like Cards */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {sortedSchedule.map((item, index) => (
              <div 
                key={index}
                className={`p-4 grid grid-cols-3 gap-4 items-center ${
                  index !== sortedSchedule.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                {/* Day */}
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-success-600 shrink-0" />
                  <span className="font-semibold text-gray-900">{item.day}</span>
                </div>

                {/* Time */}
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gray-500 shrink-0" />
                  <span className="text-gray-700">{item.time}</span>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-500 shrink-0" />
                  <span className="text-gray-700 text-sm">{item.location}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Info Note */}
          <p className="mt-4 text-sm text-gray-600 text-center">
            Jadwal dapat berubah sewaktu-waktu. Hubungi rumah sakit untuk informasi lebih lanjut.
          </p>
        </div>
      </div>
    </section>
  );
}