import DetailContent from './DetailContent';
import PopularArticles from './PopularArticles';

interface ArticleDetailLayoutProps {
  content: string[];
  author: string;
  date: string;
  readTime: string;
  category: string;
  currentSlug: string;
}

export default function ArticleDetailLayout({
  content,
  author,
  date,
  readTime,
  category,
  currentSlug,
}: ArticleDetailLayoutProps) {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Grid Layout: Content (8 cols) + Sidebar (4 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Content */}
            <DetailContent
              content={content}
              author={author}
              date={date}
              readTime={readTime}
              category={category}
            />

            {/* Sidebar - Popular Articles */}
            <PopularArticles currentSlug={currentSlug} />
          </div>
        </div>
      </div>
    </section>
  );
}