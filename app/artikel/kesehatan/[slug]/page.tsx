import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DetailHero from '@/components/sections/artikel/detail/DetailHero';
import ArticleDetailLayout from '@/components/sections/artikel/detail/ArticleDetailLayout';
import DetailRelated from '@/components/sections/artikel/detail/DetailRelated';

// Data dummy - nanti ganti dengan API
const articlesData = [
  {
    id: 1,
    title: 'Tips Menjaga Kesehatan Jantung di Usia Produktif',
    slug: 'tips-kesehatan-jantung',
    category: 'kesehatan' as const,
    excerpt: 'Penyakit jantung menjadi salah satu penyebab kematian tertinggi.',
    image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=1920&q=80',
    author: 'dr. Dewi Lestari, Sp.JP',
    date: '15 Jan 2025',
    readTime: '5 menit',
    content: [
      'Kesehatan jantung merupakan aspek vital yang harus dijaga sejak dini, terutama di usia produktif ketika aktivitas dan tanggung jawab mencapai puncaknya. Penyakit jantung masih menjadi penyebab kematian nomor satu di Indonesia, namun kabar baiknya sebagian besar kasus dapat dicegah dengan pola hidup sehat.',
      'Langkah pertama menjaga kesehatan jantung adalah dengan mengatur pola makan. Konsumsi makanan bergizi seimbang dengan memperbanyak sayur, buah, ikan, dan kacang-kacangan. Kurangi asupan garam, gula, dan lemak jenuh yang dapat meningkatkan risiko penyakit jantung. Jangan lupa untuk minum air putih minimal 8 gelas per hari.',
      'Olahraga teratur minimal 30 menit sehari juga sangat penting untuk kesehatan jantung. Pilih aktivitas yang Anda sukai seperti jalan cepat, berenang, bersepeda, atau jogging. Olahraga membantu memperkuat otot jantung, menurunkan tekanan darah, dan menjaga berat badan ideal.',
      'Kelola stres dengan baik karena stres berkepanjangan dapat meningkatkan risiko penyakit jantung. Luangkan waktu untuk relaksasi, hobi, atau meditasi. Pastikan tidur cukup 7-8 jam sehari dan hindari begadang. Jika Anda merokok, berhentilah segera karena merokok adalah faktor risiko utama penyakit jantung.',
      'Lakukan pemeriksaan kesehatan rutin minimal setahun sekali untuk memantau tekanan darah, kolesterol, dan gula darah. Deteksi dini memungkinkan penanganan lebih cepat jika ditemukan masalah. Jangan ragu berkonsultasi dengan dokter jantung jika merasakan gejala tidak normal seperti nyeri dada, sesak napas, atau jantung berdebar.',
    ],
  },
];

export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}): Promise<Metadata> {
  const { slug } = await params; // AWAIT params
  const article = articlesData.find((a) => a.slug === slug && a.category === 'kesehatan');
  
  if (!article) {
    return { title: 'Artikel Tidak Ditemukan' };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} - RSU Nirwana Banjarbaru`,
      description: article.excerpt,
      images: [article.image],
    },
  };
}

export default async function ArtikelKesehatanDetailPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug && a.category === 'kesehatan');

  if (!article) {
    notFound();
  }

  return (
    <main>
      <DetailHero
        category={article.category}
        title={article.title}
        author={article.author}
        date={article.date}
        readTime={article.readTime}
        image={article.image}
      />
      <ArticleDetailLayout
        content={article.content}
        author={article.author}
        date={article.date}
        readTime={article.readTime}
        category={article.category}
        currentSlug={article.slug}
      />
      <DetailRelated 
        currentCategory={article.category} 
        currentSlug={article.slug} 
      />
    </main>
  );
}