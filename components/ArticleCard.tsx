
import Link from 'next/link';
import Image from 'next/image';

const ArticleCard = ({ article, seriesSlug, part }: { article: any, seriesSlug: string, part: number }) => {
  return (
    <Link href={`/series/${seriesSlug}/${article.slug}`} id={article.slug}>
      <div className="group grid md:grid-cols-12 gap-8 items-center bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-transparent hover:border-purple-200">
        <div className="md:col-span-4 lg:col-span-3">
          <div className="relative h-48 rounded-lg overflow-hidden">
            <Image
              src={article.image}
              alt={article.title}
              layout="fill"
              objectFit="cover"
              className="group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
        <div className="md:col-span-8 lg:col-span-9">
          <p className="text-purple-600 font-semibold mb-2">Part {part}</p>
          <h3 className="text-3xl font-bold text-purple-900 mb-3 group-hover:text-purple-700 transition-colors">
            {article.title}
          </h3>
          <p className="text-gray-600 line-clamp-2 mb-4">{article.excerpt}</p>
          <div className="text-sm text-gray-500">
            <span>By {article.author}</span>
            <span className="mx-2">|</span>
            <span>{article.date}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ArticleCard;
