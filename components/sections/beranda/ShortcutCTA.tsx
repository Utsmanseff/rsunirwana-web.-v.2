import Link from 'next/link';
import { Phone } from 'lucide-react';

export default function ShortcutCTA() {
  return (
    <div className="relative z-20 -mt-8 lg:-mt-20">
      <div className="container mx-auto px-4">
        {/* Desktop Version */}
        <div className="hidden lg:block glass rounded-2xl p-6">
          <div className="grid grid-cols-3 gap-6">
            {/* Call Center */}
            <a
              href="tel:+625116749272"
              className="flex items-center gap-4 p-6 rounded-xl bg-green-50 hover:shadow-xl transition-all group hover:-translate-y-1"
            >
              <div className="h-16 w-16 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Phone className="h-8 w-8 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium mb-1">Call Center</p>
                <p className="font-bold text-xl text-gray-900">(0511) 674 9272</p>
              </div>
            </a>

            {/* Emergency */}
            <Link
              href="/emergency"
              className="flex items-center gap-4 p-6 rounded-xl bg-red-50 hover:bg-red-100 border-2 border-red-200 hover:shadow-xl transition-all group hover:-translate-y-1"
            >
              <div className="h-16 w-16 rounded-2xl bg-red-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <span className="text-3xl animate-pulse">🚨</span>
              </div>
              <div>
                <p className="text-sm text-red-600 font-medium mb-1">IGD Emergency</p>
                <p className="font-bold text-xl text-red-700">24 Jam Siaga</p>
              </div>
            </Link>

            {/* Get Direction */}
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=-3.4392469,114.8404913`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 rounded-xl bg-yellow-50 hover:shadow-xl transition-all group hover:-translate-y-1"
            >
              <div className="h-16 w-16 rounded-2xl bg-gradient-accent flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <svg className="h-8 w-8 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium mb-1">Get Direction</p>
                <p className="font-bold text-xl text-gray-900">Petunjuk Arah</p>
              </div>
            </a>
          </div>
        </div>

        {/* Mobile Version - Compact */}
        <div className="lg:hidden glass rounded-xl p-4">
          <div className="grid grid-cols-3 gap-3">
            {/* Call Center - Mobile */}
            <a
              href="tel:+625116749272"
              className="flex flex-col items-center gap-2 p-3 rounded-lg bg-green-50 active:bg-green-100 transition-all"
            >
              <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-md">
                <Phone className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-600 font-medium mb-0.5">Call</p>
                <p className="font-bold text-xs text-gray-900">0511-674-9272</p>
              </div>
            </a>

            {/* Emergency - Mobile */}
            <Link
              href="/emergency"
              className="flex flex-col items-center gap-2 p-3 rounded-lg bg-red-50 border-2 border-red-200 active:bg-red-100 transition-all"
            >
              <div className="h-12 w-12 rounded-xl bg-red-500 flex items-center justify-center shadow-md">
                <span className="text-xl animate-pulse">🚨</span>
              </div>
              <div className="text-center">
                <p className="text-xs text-red-600 font-medium mb-0.5">IGD</p>
                <p className="font-bold text-xs text-red-700">24 Jam</p>
              </div>
            </Link>

            {/* Get Direction - Mobile */}
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=-3.4392469,114.8404913`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 p-3 rounded-lg bg-yellow-50 active:bg-yellow-100 transition-all"
            >
              <div className="h-12 w-12 rounded-xl bg-gradient-accent flex items-center justify-center shadow-md">
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-600 font-medium mb-0.5">Arah</p>
                <p className="font-bold text-xs text-gray-900">Maps</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}