import series from '@/data/series.json';
import ArticlePreviewCard from '@/components/ArticlePreviewCard';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function SeriesPage({ params }: { params: { slug: string } }) {
  const { slug } = params;

  const seriesItem = series.find((s) => s.slug === slug);

  if (seriesItem) {
    return (
      <div>
        <header className="mb-8 pb-4 border-b-4 border-green-500">
          <Link href="/series" className="text-green-600 hover:underline mb-4 inline-block">
            &larr; All Series
          </Link>
          <h1 className="text-4xl font-bold text-gray-900">{seriesItem.title}</h1>
        </header>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {seriesItem.articles.map((article) => (
            <ArticlePreviewCard
              key={article.id}
              {...article}
              section="series"
            />
          ))}
        </div>
      </div>
    );
  }

  let article;
  let containingSeries;
  for (const s of series) {
    const foundArticle = s.articles.find(a => a.slug === slug);
    if (foundArticle) {
      article = foundArticle;
      containingSeries = s;
      break;
    }
  }

  if (!article || !containingSeries) {
    notFound();
  }

  return (
    <article>
      <header className="relative h-[60vh] w-full">
        <Image
          src={article.image}
          alt={article.title}
          layout="fill"
          objectFit="cover"
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></div>
        <div className="relative z-10 flex flex-col justify-end h-full p-8 md:p-12 text-white">
          <Link href={`/series/${containingSeries.slug}`} className="text-white hover:underline mb-4 inline-block self-start">
            &larr; Back to {containingSeries.title}
          </Link>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">{article.title}</h1>
          <div className="text-lg">
            <span>By {article.author}</span>
            <span className="mx-2">|</span>
            <span>Published on {article.date}</span>
          </div>
        </div>
      </header>

      <div className="bg-white">
        <div className="max-w-4xl mx-auto py-12 px-4">
          <p className="text-2xl text-gray-600 leading-relaxed font-serif italic mb-12 border-l-4 border-green-500 pl-6">
            {article.excerpt}
          </p>
          <div
            className="prose lg:prose-xl max-w-none text-gray-800"
            dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br />') }}
          />
        </div>
      </div>
    </article>
  );
}

export async function generateStaticParams() {
    const paths = series.flatMap(s => [
        { slug: s.slug },
        ...s.articles.map(a => ({ slug: a.slug }))
    ]);
    return paths;
}
