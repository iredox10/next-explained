'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ContentEditor from '@/components/ContentEditor';
import seriesData from '@/data/series.json';

export default function EditSeriesPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [series, setSeries] = useState<any>(null);

  useEffect(() => {
    const foundSeries = seriesData.find(s => s.id === parseInt(params.id));
    if (foundSeries) {
      setSeries(foundSeries);
    } else {
      // Handle case where series is not found, e.g., redirect to 404 or series list
      router.push('/admin/series');
    }
  }, [params.id, router]);

  if (!series) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading series data...</p>
      </div>
    );
  }

  return (
    <ContentEditor contentType="series" initialData={series} isNew={false} />
  );
}