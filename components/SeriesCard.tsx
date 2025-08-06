import Link from 'next/link';
import Image from 'next/image';

interface Series {
  id: number;
  title: string;
  slug: string;
  articles: {
    id: number;
    title: string;
    slug: string;
    image: string;
  }[];
}

interface SeriesCardProps {
  series: Series;
}

const SeriesCard = ({ series }: SeriesCardProps) => {
  const mainArticle = series.articles[0];
  const otherArticles = series.articles.slice(1, 3); // Show up to 2 other articles

  return (
    <div className="bg-white rounded-xl shadow-2xl overflow-hidden group transform hover:-translate-y-2 transition-all duration-300">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Left side: Image and Title */}
        <div className="relative h-96 md:h-auto">
          <Image
            src={mainArticle.image}
            alt={series.title}
            layout="fill"
            objectFit="cover"
            className="group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
          <div className="relative z-10 flex flex-col justify-end h-full p-8 text-white">
            <h2 className="text-4xl font-extrabold font-serif mb-2">
              <Link href={`/series/${series.slug}`} className="hover:underline">
                {series.title}
              </Link>
            </h2>
            <p className="text-lg">{series.articles.length} Stories</p>
          </div>
        </div>

        {/* Right side: Article List */}
        <div className="p-8">
          <h3 className="text-2xl font-bold mb-4">In this series</h3>
          <ul className="space-y-4">
            {series.articles.map((article, index) => (
              <li key={article.id}>
                <Link href={`/series/${article.slug}`} className="block p-4 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                  <div className="flex items-center space-x-4">
                    <span className="text-3xl font-bold text-gray-300">{index + 1}</span>
                    <div>
                      <h4 className="font-bold text-gray-800">{article.title}</h4>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SeriesCard;
