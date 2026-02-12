'use client';

import { useState } from 'react';
import Link from 'next/link';
import { X, Calendar, Clock, ListChecks } from 'lucide-react';

export default function FloatingActionButton() {
  const [isExpanded, setIsExpanded] = useState(false);

  const menuItems = [
    {
      label: 'Daftar Online',
      href: '/pendaftaran',
      icon: Calendar,
      color: 'bg-success-600 hover:bg-success-700',
    },
    {
      label: 'Lihat Jadwal',
      href: '/jadwal-dokter',
      icon: Clock,
      color: 'bg-blue-600 hover:bg-blue-700',
    },
    {
      label: 'Lihat Antrian',
      href: '/antrian',
      icon: ListChecks,
      color: 'bg-purple-600 hover:bg-purple-700',
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 lg:hidden">
      {/* Backdrop when expanded */}
      {isExpanded && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm -z-10"
          onClick={() => setIsExpanded(false)}
        />
      )}

      {/* Menu Items */}
      {isExpanded && (
        <div className="absolute bottom-20 right-0 flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
          {menuItems.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setIsExpanded(false)}
              className={`flex items-center gap-3 ${item.color} text-white px-4 py-3 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95 group`}
              style={{
                animation: `slideInRight 0.3s ease-out ${index * 0.1}s both`,
              }}
            >
              <item.icon className="h-5 w-5" />
              <span className="font-semibold text-sm whitespace-nowrap pr-1">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      )}

      {/* Main FAB Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`h-16 px-6 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 flex items-center justify-center gap-2 font-bold text-white ${
          isExpanded
            ? 'bg-red-600 hover:bg-red-700'
            : 'bg-gradient-success'
        }`}
        aria-label={isExpanded ? 'Close menu' : 'Open quick actions'}
      >
        {isExpanded ? (
          <>
            <X className="h-5 w-5" />
            <span className="text-sm">Tutup</span>
          </>
        ) : (
          <>
            <Calendar className="h-5 w-5" />
            <span className="text-sm">Daftar</span>
          </>
        )}
      </button>

      <style jsx>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}