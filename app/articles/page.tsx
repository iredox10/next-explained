import ArticlePreviewCard from '@/components/ArticlePreviewCard';
import FeaturedHero from '@/components/FeaturedHero';
import articles from '@/data/articles.json';

export default function ArticlesPage() {
  // Assuming the first article is the latest and most important
  const featuredArticle = articles[0];
  const otherArticles = articles.slice(1);

  return (
    <div className="space-y-16">
      <FeaturedHero
        title={featuredArticle.title}
        excerpt={featuredArticle.excerpt}
        author={featuredArticle.author}
        date={featuredArticle.date}
        image={featuredArticle.image}
        slug={featuredArticle.slug}
        section="articles"
      />
      
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-8 border-l-4 border-purple-500 pl-4">
          Latest Articles
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {otherArticles.map((article) => (
            <ArticlePreviewCard
              key={article.id}
              {...article}
              section="articles"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
