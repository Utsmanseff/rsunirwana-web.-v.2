import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface ServiceContentProps {
  description: string[];
}

export default function ServiceContent({ description }: ServiceContentProps) {
  return (
    <div className="p-8 lg:p-10">
      <div className="prose prose-lg max-w-none">
        {description.map((paragraph, index) => (
          <p key={index} className="text-gray-700 leading-relaxed mb-6 last:mb-0">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-8 pt-8 border-t border-gray-200">
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/appointment"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-success rounded-lg font-semibold text-white shadow-md hover:shadow-lg transition-all hover:scale-105"
          >
            <ChevronRight className="h-5 w-5" />
            Daftar Sekarang
          </Link>
          <a
            href="https://wa.me/6282150841882"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-success-500 rounded-lg font-semibold text-success-700 hover:bg-success-50 transition-all"
          >
            Hubungi via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}