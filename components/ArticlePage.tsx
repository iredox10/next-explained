import Image from 'next/image';
import Link from 'next/link';
import UpNextCard from './UpNextCard';

export default function ArticlePage({ article, seriesInfo, nextArticle }: { article: any, seriesInfo?: any, nextArticle?: any }) {
  return (
    <div className="bg-white min-h-screen">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <article className="max-w-4xl mx-auto">
          <header className="mb-8 md:mb-12 text-center">
            {seriesInfo && (
              <Link href={`/series/${seriesInfo.slug}`} className="text-purple-600 font-semibold hover:text-purple-800 transition-colors">
                {seriesInfo.title}
              </Link>
            )}
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mt-2 leading-tight">
              {article.title}
            </h1>
            <p className="text-lg text-gray-600 mt-4">{article.excerpt}</p>
            <div className="flex justify-center items-center text-sm text-gray-500 mt-6">
              <span>By {article.author}</span>
              <span className="mx-2">|</span>
              <span>Published on {article.date}</span>
            </div>
          </header>

          <div className="relative h-64 md:h-96 lg:h-[500px] rounded-lg overflow-hidden mb-8 md:mb-12 shadow-lg">
            <Image
              src={article.image}
              alt={article.title}
              layout="fill"
              objectFit="cover"
              priority
            />
          </div>

          <div className="prose prose-lg lg:prose-xl max-w-none mx-auto text-gray-800">
            {article.content}
          </div>

          {seriesInfo && nextArticle && (
            <footer className="mt-12 md:mt-16">
              <UpNextCard article={nextArticle} seriesInfo={seriesInfo} />
            </footer>
          )}
        </article>
      </main>
    </div>
  );
}
