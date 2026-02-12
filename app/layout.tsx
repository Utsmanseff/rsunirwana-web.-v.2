import type { Metadata } from "next";
import { plusJakartaSans, poppins, inter } from './fonts';
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActionButton from "@/components/layout/FloatingActionButton";

export const metadata: Metadata = {
  metadataBase: new URL('https://rsunirwana.id'), 
  title: {
    default: "RSU Nirwana Banjarbaru - Melayani Pasien Adalah Ibadah Bagi Kami",
    template: "%s | RSU Nirwana Banjarbaru"
  },
  description: "Rumah Sakit Umum Nirwana Banjarbaru - Layanan kesehatan terpercaya dengan 50+ dokter spesialis, fasilitas medis modern, IGD 24 jam, dan terakreditasi KARS.",
  keywords: [
    "rumah sakit banjarbaru",
    "rsu nirwana",
    "dokter spesialis banjarbaru",
    "igd 24 jam",
    "medical check up banjarbaru",
    "rawat inap banjarbaru",
    "bpjs banjarbaru",
    "rumah sakit kalimantan selatan"
  ],
  authors: [{ name: "RSU Nirwana Banjarbaru" }],
  creator: "RSU Nirwana Banjarbaru",
  publisher: "RSU Nirwana Banjarbaru",
  
  // OpenGraph
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://rsunirwana.id',
    siteName: 'RSU Nirwana Banjarbaru',
    title: 'RSU Nirwana Banjarbaru - Melayani Pasien Adalah Ibadah Bagi Kami',
    description: 'Rumah Sakit Umum Nirwana Banjarbaru - Layanan kesehatan terpercaya dengan dokter spesialis dan fasilitas medis modern.',
    images: [
      {
        url: '/images/og-image.png', 
        width: 1200,
        height: 630,
        alt: 'RSU Nirwana Banjarbaru',
      }
    ],
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'RSU Nirwana Banjarbaru - Melayani Pasien Adalah Ibadah Bagi Kami',
    description: 'Rumah Sakit Umum Nirwana Banjarbaru - Layanan kesehatan terpercaya.',
    images: ['/images/twitter-image.png'], 
    creator: '@rsunirwana', 
  },

  // Verification
  verification: {
    google: 'your-google-verification-code', // Dari Google Search Console
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Icons
  icons: {
    icon: [
      { url: '/icon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },

  // Manifest
  manifest: '/site.webmanifest',

  // Alternates
  alternates: {
    canonical: 'https://rsunirwana.id',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="id" 
      className={`${plusJakartaSans.variable} ${poppins.variable} ${inter.variable}`}
    >
      <head>
        {/* Preconnect untuk performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Theme Color */}
        <meta name="theme-color" content="#22c55e" />
        <meta name="msapplication-TileColor" content="#22c55e" />
      </head>
      <body className={plusJakartaSans.className}>
        <Navbar />
        {children}
        <Footer />
        <FloatingActionButton />
      </body>
    </html>
  );
}