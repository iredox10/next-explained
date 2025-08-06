import ExplainedArticleClient from './client';
import explained from '@/data/explained.json';
import { notFound } from 'next/navigation';

export default function ExplainedArticlePage({ params }: { params: { slug: string } }) {
  const article = explained.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  return <ExplainedArticleClient article={article} />;
}

export async function generateStaticParams() {
  return explained.map((article) => ({
    slug: article.slug,
  }));
}