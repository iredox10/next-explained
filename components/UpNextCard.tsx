import Link from 'next/link';
import Image from 'next/image';
import { ArrowRightIcon } from '@heroicons/react/24/solid';

interface UpNextCardProps {
  article: {
    title: string;
    slug: string;
    image: string;
  };
  seriesSlug: string;
}

const UpNextCard = ({ article, seriesSlug }: UpNextCardProps) => {
  return (
    <div className="bg-gray-100 rounded-xl mt-16">
      <div className="p-8">
        <h3 className="text-sm font-bold text-green-700 uppercase">Up Next</h3>
        <div className="grid md:grid-cols-2 gap-8 items-center mt-4">
          <div>
            <h4 className="text-3xl font-extrabold font-serif mb-4">
              <Link href={`/series/${article.slug}`} className="text-gray-800 hover:text-green-600">
                {article.title}
              </Link>
            </h4>
            <Link href={`/series/${article.slug}`} className="inline-flex items-center font-bold text-green-600 hover:underline">
              Continue to Next Part <ArrowRightIcon className="h-5 w-5 ml-2" />
            </Link>
          </div>
          <Link href={`/series/${article.slug}`} className="block h-48 relative rounded-lg overflow-hidden">
            <Image src={article.image} alt={article.title} layout="fill" objectFit="cover" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UpNextCard;
