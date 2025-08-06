import ArticlePreviewCard from '@/components/ArticlePreviewCard';
import articles from '@/data/articles.json';
import series from '@/data/series.json';
import explained from '@/data/explained.json';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const latestArticle = articles[0];
  const otherArticles = articles.slice(1);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative h-[500px] rounded-lg overflow-hidden text-white flex items-center justify-center text-center">
        <Image
          src={latestArticle.image}
          alt={latestArticle.title}
          layout="fill"
          objectFit="cover"
          className="absolute inset-0 z-0"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 z-10"></div>
        <div className="relative z-20 p-8">
          <h1 className="text-5xl font-extrabold mb-4">
            <Link href={`/articles/${latestArticle.slug}`} className="hover:underline">
              {latestArticle.title}
            </Link>
          </h1>
          <p className="text-xl max-w-3xl mx-auto">{latestArticle.excerpt}</p>
          <div className="mt-4 text-sm">
            <span>By {latestArticle.author}</span> | <span>{latestArticle.date}</span>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section>
        <h2 className="text-4xl font-bold mb-8 border-b-4 border-blue-500 pb-2">Latest Articles</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {otherArticles.map((article) => (
            <ArticlePreviewCard
              key={article.id}
              {...article}
              section="articles"
            />
          ))}
        </div>
      </section>

      {/* Featured Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Featured Series */}
        <section className="lg:col-span-2">
          <h2 className="text-4xl font-bold mb-8 border-b-4 border-green-500 pb-2">Featured Series</h2>
          <div className="space-y-8">
            {series.map((s) => (
              <div key={s.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <h3 className="text-3xl font-bold mb-4">
                  <Link href={`/series/${s.slug}`} className="text-gray-800 hover:text-green-600">
                    {s.title}
                  </Link>
                </h3>
                <div className="grid gap-6">
                  {s.articles.map((article) => (
                    <ArticlePreviewCard
                      key={article.id}
                      {...article}
                      section="series"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Explained */}
        <section>
          <h2 className="text-4xl font-bold mb-8 border-b-4 border-purple-500 pb-2">Explained</h2>
          <div className="space-y-6">
            {explained.map((article) => (
              <ArticlePreviewCard
                key={article.id}
                {...article}
                section="explained"
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
