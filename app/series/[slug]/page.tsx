import series from '@/data/series.json';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import ArticlePreviewCard from '@/components/ArticlePreviewCard';

// Helper to find the article and its containing series
function findArticleInSeries(slug: string) {
  for (const s of series) {
    const article = s.articles.find(a => a.slug === slug);
    if (article) {
      return { article, containingSeries: s };
    }
  }
  return { article: undefined, containingSeries: undefined };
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
  const { article, containingSeries } = findArticleInSeries(slug);

  if (!article || !containingSeries) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 py-12">
      {/* Left Column: Main Article Content */}
      <article className="lg:col-span-2">
        <header className="mb-8">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">{article.title}</h1>
          <div className="text-md text-gray-500">
            <span>By {article.author}</span>
            <span className="mx-2">|</span>
            <span>Published on {article.date}</span>
          </div>
        </header>
        <div className="relative h-96 rounded-lg overflow-hidden mb-8">
            <Image src={article.image} alt={article.title} layout="fill" objectFit="cover" />
        </div>
        <div
          className="prose lg:prose-xl max-w-none text-gray-800"
          dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br />') }}
        />
      </article>

      {/* Right Column: Sticky Sidebar with Series Navigation */}
      <aside className="lg:sticky top-24 h-fit">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <h3 className="text-2xl font-bold mb-4 font-serif">
            <Link href={`/series/${containingSeries.slug}`} className="text-green-700 hover:underline">
              {containingSeries.title}
            </Link>
          </h3>
          <ul className="space-y-3">
            {containingSeries.articles.map((a, index) => (
              <li key={a.id}>
                <Link href={`/series/${a.slug}`} className={`block p-3 rounded-lg transition-colors duration-200 ${a.slug === slug ? 'bg-green-100' : 'hover:bg-gray-50'}`}>
                  <div className="flex items-start space-x-4">
                    <span className={`text-2xl font-bold ${a.slug === slug ? 'text-green-600' : 'text-gray-300'}`}>{index + 1}</span>
                    <h4 className={`font-semibold ${a.slug === slug ? 'text-green-800' : 'text-gray-700'}`}>{a.title}</h4>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}

export async function generateStaticParams() {
  const paths = series.flatMap(s => [
    { slug: s.slug },
    ...s.articles.map(a => ({ slug: a.slug }))
  ]);
  return paths;
}
