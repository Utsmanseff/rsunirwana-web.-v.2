'use client';

import Link from 'next/link';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Instagram, 
  Youtube,
  ChevronRight,
  Heart,
  Stethoscope,
  Calendar,
  MessageCircle
} from 'lucide-react';

export default function Footer() {
  const latitude = -3.4392469;
  const longitude = 114.8404913;

  const quickLinks = [
    { label: 'Tentang Kami', href: '/tentang' },
    { label: 'Layanan Medis', href: '/layanan' },
    { label: 'Jadwal Dokter', href: '/dokter/jadwal' },
    { label: 'Artikel Kesehatan', href: '/informasi/artikel' },
  ];

  const services = [
    { label: 'Instalasi Gawat Darurat', href: '/layanan/igd' },
    { label: 'Rawat Jalan', href: '/layanan/rawat-jalan' },
    { label: 'Rawat Inap', href: '/layanan/rawat-inap' },
    { label: 'Medical Check Up', href: '/layanan/mcu' },
    { label: 'Laboratorium', href: '/layanan/laboratorium' },
    { label: 'Radiologi', href: '/layanan/radiologi' },
  ];

  const TikTokIcon = ({ className }: { className?: string }) => (
    <svg 
        className={className}
        viewBox="0 0 24 24" 
        fill="currentColor"
    >
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
    </svg>
    );

  const socialMedia = [
    { 
      name: 'Facebook', 
      icon: Facebook, 
      href: 'https://facebook.com/rsunirwana',
      color: 'hover:bg-blue-600'
    },
    { 
      name: 'Instagram', 
      icon: Instagram, 
      href: 'https://instagram.com/nirwanabanjarbaru',
      color: 'hover:bg-pink-700'
    },
    { 
      name: 'TikTok', 
      icon: TikTokIcon, 
      href: 'https://tiktok.com/@rsunirwana',
      color: 'hover:bg-black'
    },
    { 
      name: 'Youtube', 
      icon: Youtube, 
      href: 'https://youtube.com/@rsunirwana',
      color: 'hover:bg-red-600'
    },
  ];

  return (
    <footer className="bg-linear-to-br from-gray-300 via-white to-slate-50/30">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Column 1: About & Contact */}
          <div className="lg:col-span-5">
            {/* Logo */}
            <Link href="/" className="inline-flex items-center gap-3 group mb-6">
              <div className="relative">
                <img 
                  src="/images/icon.webp" 
                  alt="RSU Nirwana Banjarbaru" 
                  className="h-14 w-auto object-contain transition-all group-hover:scale-105"
                />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-gray-900">RSU Nirwana</h3>
                <p className="text-sm text-gray-600 font-medium">Banjarbaru</p>
              </div>
            </Link>

            <p className="text-gray-600 mb-6 leading-relaxed">
              Rumah Sakit Umum Nirwana Banjarbaru berkomitmen memberikan pelayanan kesehatan terbaik dengan didukung tenaga medis profesional dan fasilitas modern.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-success-100 p-2">
                  <MapPin className="h-5 w-5 text-success-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Alamat</p>
                  <p className="font-semibold text-gray-900">Jl. Panglima Batur No.42</p>
                  <p className="text-sm text-gray-600">Loktabat Utara, Banjarbaru Utara</p>
                  <p className="text-sm text-gray-600">Kalimantan Selatan 70711</p>
                </div>
              </div>

              <a 
                href="tel:+625116749272" 
                className="flex items-start gap-3 text-gray-700 hover:text-success-600 transition-colors group"
              >
                <div className="rounded-lg bg-success-100 p-2 group-hover:bg-success-200 transition-colors">
                  <Phone className="h-5 w-5 text-success-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Telepon</p>
                  <p className="font-semibold">(0511) 674 927</p>
                  <p className="text-sm text-gray-600">WhatsApp: 0821 5084 1882</p>
                </div>
              </a>

              <a 
                href="mailto:official@rsunirwana.id" 
                className="flex items-start gap-3 text-gray-700 hover:text-success-600 transition-colors group"
              >
                <div className="rounded-lg bg-success-100 p-2 group-hover:bg-success-200 transition-colors">
                  <Mail className="h-5 w-5 text-success-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Email</p>
                  <p className="font-semibold">official@rsunirwana.id</p>
                </div>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <div className="h-1 w-8 bg-gradient-success rounded-full"></div>
              Menu Cepat
            </h4>
            <ul className="space-y-3 mb-8">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="flex items-center gap-2 text-gray-600 hover:text-success-600 transition-colors group"
                  >
                    <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform text-success-500" />
                    <span className="font-medium">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Google Maps - Desktop */}
            <div className="hidden lg:block">
              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-success-600" />
                Lokasi Kami
              </h4>
              <div className="rounded-xl overflow-hidden shadow-lg border-2 border-success-100">
                <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3982.8583848484!2d${longitude}!3d${latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2de6810937c2453b%3A0x15777bb0c8db4c58!2sRumah%20Sakit%20Umum%20Nirwana%20Banjarbaru!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid&z=15`}
                width="100%"
                height="150"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-4">
            <h4 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <div className="h-1 w-8 bg-gradient-success rounded-full"></div>
              Layanan Kami
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.label}>
                  <Link 
                    href={service.href}
                    className="flex items-center gap-2 text-gray-600 hover:text-success-600 transition-colors group"
                  >
                    <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform text-success-500" />
                    <span className="font-medium">{service.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 bg-red-50 border-2 border-red-200 rounded-xl">
              <p className="text-red-600 font-bold text-sm mb-1">🚨 LAYANAN 24 JAM</p>
              <p className="text-gray-600 text-sm">Instalasi Gawat Darurat siap melayani Anda</p>
            </div>
          </div>
        </div>

        {/* Google Maps - Mobile Only */}
        <div className="lg:hidden mt-12">
          <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-success-600" />
            Lokasi Kami
          </h4>
          <div className="rounded-xl overflow-hidden shadow-lg border-2 border-success-100">
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3982.8583848484!2d${longitude}!3d${latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2de6810937c2453b%3A0x15777bb0c8db4c58!2sRumah%20Sakit%20Umum%20Nirwana%20Banjarbaru!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid&z=15`}
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            ></iframe>
          </div>
        </div>

        {/* Social Media & CTA */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Social Media */}
            <div>
              <p className="text-gray-600 font-medium mb-4 text-center lg:text-left">
                Ikuti Kami di Media Sosial
              </p>
              <div className="flex items-center gap-3">
                {socialMedia.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`h-12 w-12 rounded-xl bg-white border-2 border-gray-200 flex items-center justify-center text-gray-600 hover:text-white transition-all hover:scale-110 hover:border-transparent shadow-sm hover:shadow-lg ${social.color}`}
                      aria-label={social.name}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/pendaftaran"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-success rounded-xl font-bold text-white shadow-lg hover:shadow-2xl transition-all hover:scale-105"
              >
                <Calendar className="h-5 w-5" />
                Daftar Online
              </Link>
              <a
                href="https://wa.me/6282150841882"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 rounded-xl font-bold text-white hover:bg-green-700 transition-all hover:scale-105 shadow-lg"
              >
                <Phone className="h-5 w-5" />
                WhatsApp Kami
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 bg-white">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
            <p className="flex items-center gap-2">
              © {new Date().getFullYear()} RSU Nirwana Banjarbaru. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}