import series from '@/data/series.json';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import ArticlePreviewCard from '@/components/ArticlePreviewCard';
import SeriesHeader from '@/components/SeriesHeader';
import UpNextCard from '@/components/UpNextCard';

// Helper to find the article and its containing series
function findArticleInSeries(slug: string) {
  for (const s of series) {
    const articleIndex = s.articles.findIndex(a => a.slug === slug);
    if (articleIndex !== -1) {
      return {
        article: s.articles[articleIndex],
        containingSeries: s,
        articleIndex,
      };
    }
  }
  return { article: undefined, containingSeries: undefined, articleIndex: -1 };
}

export default function SeriesPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const seriesItem = series.find((s) => s.slug === slug);

  // Case 1: The slug is for a Series Overview page
  if (seriesItem) {
    const mainArticle = seriesItem.articles[0];
    return (
      <div>
        <header className="relative h-[400px] rounded-lg overflow-hidden mb-12">
          <Image
            src={mainArticle.image}
            alt={seriesItem.title}
            layout="fill"
            objectFit="cover"
          />
          <div className="absolute inset-0 bg-green-900 bg-opacity-60"></div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center p-8">
            <h1 className="text-5xl font-extrabold font-serif">{seriesItem.title}</h1>
            <p className="mt-4 text-lg">{seriesItem.articles.length} stories in this series</p>
          </div>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {seriesItem.articles.map(article => (
            <ArticlePreviewCard key={article.id} {...article} section="series" />
          ))}
        </div>
      </div>
    );
  }

  // Case 2: The slug is for an individual Article within a series
  const { article, containingSeries, articleIndex } = findArticleInSeries(slug);

  if (!article || !containingSeries) {
    notFound();
  }

  const previousArticle = containingSeries.articles[articleIndex - 1];
  const nextArticle = containingSeries.articles[articleIndex + 1];

  return (
    <>
      <SeriesHeader
        seriesTitle={containingSeries.title}
        seriesSlug={containingSeries.slug}
        currentArticleIndex={articleIndex}
        totalArticles={containingSeries.articles.length}
        previousArticle={previousArticle}
        nextArticle={nextArticle}
      />
      <article className="max-w-4xl mx-auto py-12">
        <header className="mb-8 text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">{article.title}</h1>
          <div className="text-md text-gray-500">
            <span>By {article.author}</span>
            <span className="mx-2">|</span>
            <span>Published on {article.date}</span>
          </div>
        </header>
        <div className="relative h-[60vh] rounded-lg overflow-hidden mb-12">
            <Image src={article.image} alt={article.title} layout="fill" objectFit="cover" />
        </div>
        <div
          className="prose lg:prose-xl max-w-none text-gray-800"
          dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br />') }}
        />
        
        {nextArticle && (
          <UpNextCard article={nextArticle} seriesSlug={containingSeries.slug} />
        )}
      </article>
    </>
  );
}

export async function generateStaticParams() {
  const paths = series.flatMap(s => [
    { slug: s.slug },
    ...s.articles.map(a => ({ slug: a.slug }))
  ]);
  return paths;
}
