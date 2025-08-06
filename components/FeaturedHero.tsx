
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const FeaturedHero = ({ article }: { article: any }) => {
  if (!article) return null;

  return (
    <section className="relative bg-gray-900 text-white">
      <div className="absolute inset-0">
        <Image
          src={article.image}
          alt={article.title}
          layout="fill"
          objectFit="cover"
          className="opacity-40"
          priority
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
        <div className="max-w-4xl">
          <p className="text-lg font-semibold uppercase tracking-wider text-purple-300 mb-2">
            Featured Story
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4 text-shadow-lg">
            {article.title}
          </h1>
          <p className="text-xl text-purple-100 font-light mb-8">
            {article.excerpt}
          </p>
          <Link href={`/articles/${article.slug}`}>
            <div className="inline-flex items-center bg-purple-600 text-white font-bold text-lg px-8 py-4 rounded-full hover:bg-purple-700 transition-colors duration-300 shadow-lg">
              <span>Read Full Story</span>
              <ArrowRight className="ml-3 h-6 w-6" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedHero;
