'use client';

import Link from 'next/link';
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/solid';

interface SeriesArticle {
  slug: string;
  title: string;
}

interface SeriesHeaderProps {
  seriesTitle: string;
  seriesSlug: string;
  currentArticleIndex: number;
  totalArticles: number;
  previousArticle?: SeriesArticle;
  nextArticle?: SeriesArticle;
}

const SeriesHeader = ({
  seriesTitle,
  seriesSlug,
  currentArticleIndex,
  totalArticles,
  previousArticle,
  nextArticle,
}: SeriesHeaderProps) => {
  const progressPercentage = ((currentArticleIndex + 1) / totalArticles) * 100;

  return (
    <div className="sticky top-[68px] bg-white shadow-md z-40">
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 h-1">
        <div className="bg-green-600 h-1" style={{ width: `${progressPercentage}%` }}></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          {/* Left Side: Series Info */}
          <div className="flex items-center">
            <Link href={`/series/${seriesSlug}`} className="font-bold text-green-700 hover:underline">
              {seriesTitle}
            </Link>
            <span className="mx-3 text-gray-400">|</span>
            <span className="text-sm text-gray-600">
              Part {currentArticleIndex + 1} of {totalArticles}
            </span>
          </div>

          {/* Right Side: Navigation */}
          <div className="flex items-center space-x-4">
            <Link
              href={previousArticle ? `/series/${previousArticle.slug}` : '#'}
              className={`flex items-center text-sm text-gray-700 hover:text-black ${!previousArticle ? 'pointer-events-none text-gray-400' : ''}`}
              aria-disabled={!previousArticle}
            >
              <ArrowLeftIcon className="h-4 w-4 mr-2" />
              Previous
            </Link>
            <Link
              href={nextArticle ? `/series/${nextArticle.slug}` : '#'}
              className={`flex items-center text-sm text-gray-700 hover:text-black ${!nextArticle ? 'pointer-events-none text-gray-400' : ''}`}
              aria-disabled={!nextArticle}
            >
              Next
              <ArrowRightIcon className="h-4 w-4 ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeriesHeader;
