import { notFound } from 'next/navigation';
import articles from '@/data/articles.json';
import ArticlePage from '@/components/ArticlePage';

export default function Article({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  return <ArticlePage article={article} />;
}

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

