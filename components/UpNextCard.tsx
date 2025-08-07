import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function UpNextCard({ article, seriesInfo }: { article: any, seriesInfo: any }) {
  return (
    <div className="bg-gray-50 rounded-2xl p-8 mt-16">
      <p className="text-sm font-semibold text-purple-600 uppercase tracking-wider">Up Next</p>
      <h3 className="text-2xl font-bold text-purple-900 mt-2">{seriesInfo.title}</h3>
      <p className="text-gray-500 mt-1">Part {seriesInfo.part + 1} of {seriesInfo.totalPages}</p>
      
      <div className="mt-6">
        <Link href={`/series/${seriesInfo.slug}/${article.slug}`}>
          <div className="group grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 relative h-32 rounded-lg overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                layout="fill"
                objectFit="cover"
                className="group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="md:col-span-8">
              <h4 className="text-xl font-bold text-gray-800 group-hover:text-purple-700 transition-colors">{article.title}</h4>
              <p className="text-gray-600 line-clamp-2 mt-2">{article.excerpt}</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
