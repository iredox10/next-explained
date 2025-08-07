import { notFound } from 'next/navigation';
import explained from '@/data/explained.json';
import ExplainedArticleClient from './client';

export default function Explained({ params }: { params: { slug: string } }) {
  const article = explained.find((e) => e.slug === params.slug);

  if (!article) {
    notFound();
  }

  return <ExplainedArticleClient article={article} />;
}

export async function generateStaticParams() {
  return explained.map((item) => ({
    slug: item.slug,
  }));
}
