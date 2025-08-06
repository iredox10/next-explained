import ArticlePreviewCard from '@/components/ArticlePreviewCard';
import explained from '@/data/explained.json';

export default function ExplainedPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 border-b-4 border-purple-500 pb-2">All Explained</h1>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {explained.map((article) => (
          <ArticlePreviewCard
            key={article.id}
            {...article}
            section="explained"
          />
        ))}
      </div>
    </div>
  );
}
