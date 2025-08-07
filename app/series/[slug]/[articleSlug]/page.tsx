import { notFound } from 'next/navigation';
import series from '@/data/series.json';
import ArticlePage from '@/components/ArticlePage';

export default function SeriesArticlePage({ params }: { params: { slug: string, articleSlug: string } }) {
  const seriesItem = series.find((s) => s.slug === params.slug);
  const articleIndex = seriesItem?.articles.findIndex((a) => a.slug === params.articleSlug);

  if (!seriesItem || articleIndex === -1 || articleIndex === undefined) {
    notFound();
  }

  const article = seriesItem.articles[articleIndex];
  const nextArticle = articleIndex < seriesItem.articles.length - 1 ? seriesItem.articles[articleIndex + 1] : null;

  return (
    <ArticlePage
      article={article}
      seriesInfo={{
        title: seriesItem.title,
        slug: seriesItem.slug,
        part: articleIndex + 1,
        totalPages: seriesItem.articles.length,
      }}
      nextArticle={nextArticle}
    />
  );
}

export async function generateStaticParams() {
  const paths = series.flatMap((s) =>
    s.articles.map((a) => ({
      slug: s.slug,
      articleSlug: a.slug,
    }))
  );
  return paths;
}
