import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface DoctorCardProps {
  id: string;
  name: string;
  slug: string;
  specialist: string;
  photo: string;
  practiceDays: string[];
}

export default function DoctorCard({ id, name, slug, specialist, photo, practiceDays }: DoctorCardProps) {
  const daysText = practiceDays.join(', ');
  
  return (
    <Link 
      href={`/dokter/${slug}`}
      className="flex items-start gap-4 p-5 bg-white rounded-xl border-2 border-gray-100 hover:border-success-300 hover:shadow-lg transition-all duration-300 group"
    >
      {/* Photo */}
      <div className="shrink-0">
        <div className="relative w-30 h-30 rounded-lg overflow-hidden bg-gray-100">
          <img
            src={photo}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-gray-900 text-base mb-1.5 leading-tight group-hover:text-success-700 transition-colors">
          {name}
        </h3>
        
        <p className="text-sm text-gray-600 mb-1.5 leading-tight">
          Spesialisasi: <span className="font-medium text-gray-700">{specialist}</span>
        </p>

        <p className="text-xs text-gray-500 leading-tight">
          Praktik: {daysText}
        </p>
      </div>

      {/* Arrow Icon */}
      <div className="shrink-0 self-center">
        <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-success-600 group-hover:translate-x-1 transition-all" strokeWidth={2.5} />
      </div>
    </Link>
  );
}