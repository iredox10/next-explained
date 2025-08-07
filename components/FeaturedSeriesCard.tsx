
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const FeaturedSeriesCard = ({ series }: { series: any }) => {
  if (!series) return null;

  const firstArticleImage = series.articles[0]?.image || '/placeholder.jpg';

  return (
    <section className="mb-16">
      <Link href={`/series/${series.slug}`}>
        <div className="group relative rounded-2xl shadow-xl overflow-hidden">
          <div className="relative h-[400px]">
            <Image
              src={firstArticleImage}
              alt={series.title}
              layout="fill"
              objectFit="cover"
              className="group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </div>
          <div className="absolute bottom-0 left-0 p-8 text-white">
            <p className="text-lg font-semibold uppercase tracking-wider text-purple-300 mb-1">
              Featured Series
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-3">{series.title}</h2>
            <div className="flex items-center font-semibold text-lg text-purple-200 group-hover:text-white transition-colors">
              <span>Explore the {series.articles.length}-part series</span>
              <ArrowRight className="ml-2 h-6 w-6 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
};

export default FeaturedSeriesCard;
