import ArticlePreviewCard from '@/components/ArticlePreviewCard';
import articles from '@/data/articles.json';

export default function ArticlesPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 border-b-4 border-blue-500 pb-2">All Articles</h1>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticlePreviewCard
            key={article.id}
            {...article}
            section="articles"
          />
        ))}
      </div>
    </div>
  );
}
