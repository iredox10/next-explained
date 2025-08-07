import { notFound } from 'next/navigation';
import explained from '@/data/explained.json';
import ExplainedPage from './client';

export default function Explained({ params }: { params: { slug: string } }) {
  const item = explained.find((e) => e.slug === params.slug);

  if (!item) {
    notFound();
  }

  return <ExplainedPage item={item} />;
}

export async function generateStaticParams() {
  return explained.map((item) => ({
    slug: item.slug,
  }));
}
