'use client';

import { 
  Target,
  Lightbulb,
} from 'lucide-react';
import { useState } from 'react';

export default function VisiMisi () {
    const [activeTab, setActiveTab] = useState<'visi' | 'misi'>('visi');

    const visiMisi = {
        visi: "Menjadi rumah sakit pilihan utama yang terpercaya dalam memberikan pelayanan kesehatan berkualitas tinggi dengan mengutamakan kepuasan dan keselamatan pasien.",
        misi: [
        "Memberikan pelayanan kesehatan yang profesional, ramah, dan berkualitas tinggi",
        "Menyediakan fasilitas medis modern dan teknologi kesehatan terkini",
        "Mengembangkan kompetensi tenaga medis melalui pelatihan berkelanjutan",
        "Menjalin kerjasama dengan berbagai institusi untuk meningkatkan kualitas pelayanan",
        "Memberikan kontribusi positif bagi peningkatan derajat kesehatan masyarakat"
        ]
    };

    return (
        <section className="py-12 md:py-16 lg:py-20 bg-linear-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12 lg:mb-16">
            <span className="inline-block px-4 py-2 bg-success-100 text-success-700 rounded-full text-sm font-semibold mb-4">
              Visi & Misi
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3 md:mb-4">
              Tujuan &{' '}
              <span className="text-gradient">
                Komitmen Kami
              </span>
            </h2>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              Visi dan misi yang memandu setiap langkah pelayanan kami
            </p>
          </div>

          {/* Mobile Tabs (lg:hidden) */}
          <div className="lg:hidden max-w-md mx-auto mb-6">
            <div className="flex gap-2 bg-gray-100 p-1.5 rounded-xl">
              <button
                onClick={() => setActiveTab('visi')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold text-sm transition-all ${
                  activeTab === 'visi'
                    ? 'bg-white text-success-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Target className="h-4 w-4" />
                Visi
              </button>
              <button
                onClick={() => setActiveTab('misi')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold text-sm transition-all ${
                  activeTab === 'misi'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Lightbulb className="h-4 w-4" />
                Misi
              </button>
            </div>
          </div>

          {/* Mobile Content (lg:hidden) */}
          <div className="lg:hidden max-w-md mx-auto">
            {activeTab === 'visi' ? (
              <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-success-100 animate-in fade-in duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div className="shrink-0">
                    <div className="h-12 w-12 rounded-xl bg-linear-to-br from-success-500 to-success-600 flex items-center justify-center shadow-lg">
                      <Target className="h-6 w-6 text-white" strokeWidth={2.5} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">Visi</h3>
                    <div className="h-1 w-12 bg-gradient-success rounded-full"></div>
                  </div>
                </div>
                <p className="text-base text-gray-700 leading-relaxed">
                  {visiMisi.visi}
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-100 animate-in fade-in duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div className="shrink-0">
                    <div className="h-12 w-12 rounded-xl bg-linear-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                      <Lightbulb className="h-6 w-6 text-white" strokeWidth={2.5} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">Misi</h3>
                    <div className="h-1 w-12 bg-gradient-accent rounded-full"></div>
                  </div>
                </div>
                <ul className="space-y-3">
                  {visiMisi.misi.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-700 text-sm">
                      <div className="shrink-0 mt-0.5">
                        <div className="h-5 w-5 rounded-full bg-linear-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                          <span className="text-xs font-bold text-white">{index + 1}</span>
                        </div>
                      </div>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Desktop Grid (hidden lg:grid) */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Visi Card */}
            <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-lg border-2 border-success-100 hover:shadow-2xl transition-all duration-300 group">
              <div className="flex items-start gap-6 mb-6">
                <div className="shrink-0">
                  <div className="h-16 w-16 rounded-2xl bg-linear-to-br from-success-500 to-success-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Target className="h-8 w-8 text-white" strokeWidth={2.5} />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-gray-900 mb-2">Visi</h3>
                  <div className="h-1 w-16 bg-gradient-success rounded-full"></div>
                </div>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                {visiMisi.visi}
              </p>
            </div>

            {/* Misi Card */}
            <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-lg border-2 border-success-100 hover:shadow-2xl transition-all duration-300 group">
              <div className="flex items-start gap-6 mb-6">
                <div className="shrink-0">
                  <div className="h-16 w-16 rounded-2xl bg-linear-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Lightbulb className="h-8 w-8 text-white" strokeWidth={2.5} />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-gray-900 mb-2">Misi</h3>
                  <div className="h-1 w-16 bg-gradient-accent rounded-full"></div>
                </div>
              </div>
              <ul className="space-y-4">
                {visiMisi.misi.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-700">
                    <div className="shrink-0 mt-1">
                      <div className="h-6 w-6 rounded-full bg-linear-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                        <span className="text-xs font-bold text-white">{index + 1}</span>
                      </div>
                    </div>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
}