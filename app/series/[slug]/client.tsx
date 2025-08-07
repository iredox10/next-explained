'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SeriesHeader from '@/components/SeriesHeader';
import ArticleCard from '@/components/ArticleCard';

export default function SeriesClientPage({ seriesItem }: { seriesItem: any }) {
  const [visibleArticles, setVisibleArticles] = useState(3);

  const showMore = () => {
    setVisibleArticles(seriesItem.articles.length);
  };

  return (
    <div className="bg-purple-50 min-h-screen">
      <SeriesHeader series={seriesItem} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <AnimatePresence>
              {seriesItem.articles.slice(0, visibleArticles).map((article: any, index: number) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ArticleCard
                    article={article}
                    seriesSlug={seriesItem.slug}
                    part={index + 1}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {visibleArticles < seriesItem.articles.length && (
            <div className="text-center mt-12">
              <button
                onClick={showMore}
                className="inline-flex items-center bg-white text-purple-700 font-bold text-lg px-8 py-4 rounded-full hover:bg-purple-100 transition-colors duration-300 shadow-md"
              >
                <span>Show All {seriesItem.articles.length} Parts</span>
                <ChevronDown className="ml-2 h-6 w-6" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
