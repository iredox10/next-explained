
import Link from 'next/link';
import Image from 'next/image';

const SeriesGridCard = ({ series }: { series: any }) => {
  const firstArticleImage = series.articles[0]?.image || '/placeholder.jpg';

  return (
    <Link href={`/series/${series.slug}`}>
      <div className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col">
        <div className="relative h-64">
          <Image
            src={firstArticleImage}
            alt={series.title}
            layout="fill"
            objectFit="cover"
            className="group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-4 right-4 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            {series.articles.length} Parts
          </div>
        </div>
        <div className="p-6 flex-grow flex flex-col">
          <h3 className="text-2xl font-bold text-purple-900 mb-3 flex-grow group-hover:text-purple-700 transition-colors">
            {series.title}
          </h3>
          <p className="text-gray-600 line-clamp-3">
            A deep dive into {series.title.toLowerCase()}.
          </p>
        </div>
      </div>
    </Link>
  );
};

export default SeriesGridCard;
