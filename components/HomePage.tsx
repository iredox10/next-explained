'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import series from '@/data/series.json';
import explained from '@/data/explained.json';
import FeaturedHero from './FeaturedHero';
import LatestArticles from './LatestArticles';

const featuredExplained = explained.slice(0, 3);
const featuredSeries = series.slice(0, 1);

export default function HomePage({ articles }: { articles: any[] }) {
  const featuredArticle = articles[0];
  const latestArticles = articles.slice(1, 4);

  return (
    <div className="bg-white text-gray-800">
      <FeaturedHero article={featuredArticle} />
      <LatestArticles articles={latestArticles} />

      {/* Featured Explained Section */}
      <section className="py-16 md:py-24 bg-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-purple-800 mb-12 text-center">
            Hot Topics, Explained
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredExplained.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href={`/explained/${article.slug}`}>
                  <div className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col">
                    <div className="relative h-64">
                      <Image
                        src={article.image}
                        alt={article.title}
                        layout="fill"
                        objectFit="cover"
                        className="group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <h3 className="text-2xl font-bold text-purple-900 mb-3 flex-grow">{article.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>
                      <div className="flex items-center font-semibold text-purple-600 group-hover:text-purple-800 transition-colors duration-300 mt-auto">
                        <span>Read the explanation</span>
                        <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Series Section */}
      {featuredSeries.map((seriesItem) => (
        <section key={seriesItem.id} className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-purple-800 mb-4 text-center">
              Dive Deeper with Our Series
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto text-center mb-12">
              Explore a collection of articles on a single topic, providing a comprehensive overview.
            </p>
            <div className="bg-purple-50 rounded-2xl shadow-xl p-8 md:p-12">
              <div className="grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5">
                  <h3 className="text-4xl font-bold text-purple-900 mb-4">{seriesItem.title}</h3>
                  <p className="text-lg text-gray-600 mb-6">
                    This series explores {seriesItem.title.toLowerCase()}.
                  </p>
                  <Link href={`/series/${seriesItem.slug}`}>
                    <div className="inline-block bg-purple-600 text-white font-bold text-lg px-8 py-4 rounded-full hover:bg-purple-700 transition-colors duration-300">
                      <span>View Full Series</span>
                      <ArrowRight className="inline-block ml-2 h-5 w-5" />
                    </div>
                  </Link>
                </div>
                <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {seriesItem.articles.slice(0, 2).map((article) => (
                    <Link key={article.id} href={`/series/${seriesItem.slug}#${article.slug}`}>
                      <div className="group bg-gray-100 rounded-lg p-4 hover:bg-gray-200 transition-colors duration-300">
                        <h4 className="text-lg font-bold text-purple-900 mb-2">{article.title}</h4>
                        <p className="text-sm text-gray-600 line-clamp-2">{article.excerpt}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}