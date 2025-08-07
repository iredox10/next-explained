'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ContentEditor from '@/components/ContentEditor';
import explainedData from '@/data/explained.json';

export default function EditExplainedPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [explained, setExplained] = useState<any>(null);

  useEffect(() => {
    const foundExplained = explainedData.find(e => e.id === parseInt(params.id));
    if (foundExplained) {
      setExplained(foundExplained);
    } else {
      // Handle case where explained article is not found, e.g., redirect to 404 or explained list
      router.push('/admin/explained');
    }
  }, [params.id, router]);

  if (!explained) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading explained article data...</p>
      </div>
    );
  }

  return (
    <ContentEditor contentType="explained" initialData={explained} isNew={false} />
  );
}