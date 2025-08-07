'use client';

import { useParams } from 'next/navigation';
import ArticleEditor from '@/components/ArticleEditor';
import articles from '@/data/articles_admin.json';

export default function EditArticlePage() {
  const { id } = useParams();
  const article = articles.find(a => a.id === parseInt(id as string));

  if (!article) {
    return <div>Article not found.</div>;
  }

  return <ArticleEditor isNew={false} article={article} />;
}
