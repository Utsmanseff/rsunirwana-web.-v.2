'use client';

import { useState } from 'react';
import { FileText, Heart, Tag, Newspaper } from 'lucide-react';

interface ArtikelTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function ArtikelTabs({ activeCategory, onCategoryChange }: ArtikelTabsProps) {
  const categories = [
    {
      id: 'semua',
      label: 'Semua Artikel',
      icon: FileText,
      color: 'success',
    },
    {
      id: 'kesehatan',
      label: 'Artikel Kesehatan',
      icon: Heart,
      color: 'red',
    },
    {
      id: 'promo',
      label: 'Promo & Paket',
      icon: Tag,
      color: 'orange',
    },
    {
      id: 'berita',
      label: 'Berita',
      icon: Newspaper,
      color: 'blue',
    },
  ];

  return (
    <div className="bg-gray-50 py-8 sticky top-0 z-30 border-b border-gray-200">
      <div className="container mx-auto px-4">
        {/* Desktop Tabs */}
        <div className="hidden md:flex items-center justify-center gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;
            
            return (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`flex items-center gap-3 px-6 py-3 rounded-xl font-bold transition-all ${
                  isActive
                    ? 'bg-gradient-success text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-success-50 border-2 border-gray-200 hover:border-success-300'
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={2.5} />
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Mobile Dropdown */}
        <div className="md:hidden">
          <select
            value={activeCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl font-semibold text-gray-700 focus:outline-none focus:border-success-400 focus:ring-4 focus:ring-success-100"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}