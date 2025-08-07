import { notFound } from 'next/navigation';
import series from '@/data/series.json';
import SeriesClientPage from './client';

export default function SeriesPage({ params }: { params: { slug: string } }) {
  const seriesItem = series.find((s) => s.slug === params.slug);

  if (!seriesItem) {
    notFound();
  }

  return <SeriesClientPage seriesItem={seriesItem} />;
}

export async function generateStaticParams() {
  return series.map((s) => ({
    slug: s.slug,
  }));
}
