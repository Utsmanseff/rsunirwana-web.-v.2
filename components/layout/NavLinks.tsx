import { NavItem } from '@/types';

export const navItems: NavItem[] = [
  {
    label: 'Beranda',
    href: '/',
  },
  {
    label: 'Tentang Kami',
    href: '/tentang',
  },
  {
    label: 'Dokter',
    href: '/dokter',
  },
  {
    label: 'Layanan Unggulan',
    href: '/layanan-unggulan',
  },
  {
    label: 'Layanan',
    href: '/layanan',
    children: [
      { label: 'Instalasi Gawat Darurat', href: '/layanan/igd-24-jam' },
      { label: 'Rawat Jalan', href: '/layanan/rawat-jalan' },
      { label: 'Rawat Inap', href: '/layanan/rawat-inap' },
      { label: 'Medical Check Up', href: '/layanan/medical-check-up' },
      { label: 'Semua Layanan', href: '/layanan' },
    ],
  },
  {
    label: 'Informasi',
    href: '/artikel',
    children: [
      { label: 'Artikel Kesehatan', href: '/artikel/kesehatan' },
      { label: 'Promo & Paket', href: '/artikel/promo' },
      { label: 'Berita', href: '/artikel/berita' },
      { label: 'Semua Artikel', href: '/artikel' },
    ],
  },
];