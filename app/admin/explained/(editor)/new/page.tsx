'use client';

import ContentEditor from '@/components/ContentEditor';

export default function NewExplainedPage() {
  return (
    <ContentEditor contentType="explained" isNew={true} />
  );
}