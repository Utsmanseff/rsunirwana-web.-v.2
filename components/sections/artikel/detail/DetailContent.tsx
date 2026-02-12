'use client';

import { Calendar, Clock, User, Share2, Facebook, Twitter, Send } from 'lucide-react';

interface DetailContentProps {
  content: string[];
  author: string;
  date: string;
  readTime: string;
  category: string;
}

export default function DetailContent({ content, author, date, readTime, category }: DetailContentProps) {
  const categoryColors: { [key: string]: string } = {
    kesehatan: 'bg-red-100 text-red-700 border-red-200',
    promo: 'bg-orange-100 text-orange-700 border-orange-200',
    berita: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  const categoryLabels: { [key: string]: string } = {
    kesehatan: 'Kesehatan',
    promo: 'Promo',
    berita: 'Berita',
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = document.title;

    const shareUrls: { [key: string]: string } = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`,
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
  };

  return (
    <div className="lg:col-span-8">
      {/* Article Meta Info */}
      <div className="mb-8 p-6 bg-gray-50 rounded-2xl border border-gray-200">
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <span className="flex items-center gap-2">
            <User className="h-4 w-4 text-success-600" />
            <span className="font-semibold text-gray-900">{author}</span>
          </span>
          <span className="hidden sm:inline text-gray-300">•</span>
          <span className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-success-600" />
            {date}
          </span>
          <span className="hidden sm:inline text-gray-300">•</span>
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-success-600" />
            {readTime} baca
          </span>
          <span className="hidden sm:inline text-gray-300">•</span>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 ${categoryColors[category]} rounded-full text-xs font-bold border`}>
            {categoryLabels[category]}
          </span>
        </div>
      </div>

      {/* Article Content */}
      <article className="prose prose-lg max-w-none">
        {content.map((paragraph, index) => (
          <p 
            key={index} 
            className="text-lg text-gray-700 leading-relaxed mb-6 text-justify"
            style={{
              animation: `fadeIn 0.6s ease-out ${index * 0.1}s both`,
            }}
          >
            {paragraph}
          </p>
        ))}
      </article>

      {/* Share Section */}
      <div className="mt-12 pt-8 border-t-2 border-gray-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <Share2 className="h-4 w-4" />
              Bagikan artikel ini:
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleShare('facebook')}
                className="h-11 w-11 rounded-xl bg-blue-600 hover:bg-blue-700 flex items-center justify-center text-white transition-all hover:scale-110 shadow-md hover:shadow-lg"
                aria-label="Share to Facebook"
              >
                <Facebook className="h-5 w-5" fill="currentColor" />
              </button>
              <button
                onClick={() => handleShare('twitter')}
                className="h-11 w-11 rounded-xl bg-sky-500 hover:bg-sky-600 flex items-center justify-center text-white transition-all hover:scale-110 shadow-md hover:shadow-lg"
                aria-label="Share to Twitter"
              >
                <Twitter className="h-5 w-5" fill="currentColor" />
              </button>
              <button
                onClick={() => handleShare('whatsapp')}
                className="h-11 w-11 rounded-xl bg-green-600 hover:bg-green-700 flex items-center justify-center text-white transition-all hover:scale-110 shadow-md hover:shadow-lg"
                aria-label="Share to WhatsApp"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>

          <a
            href="https://wa.me/6282150841882"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-success rounded-xl font-bold text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <Send className="h-4 w-4" />
            Hubungi Kami
          </a>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}