'use client';

import ContentEditor from '@/components/ContentEditor';

export default function NewSeriesPage() {
  return (
    <ContentEditor contentType="series" isNew={true} />
  );
}