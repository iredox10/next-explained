'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, ArrowRight } from 'lucide-react';
import explained from '@/data/explained.json';

export default function ExplainedPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExplained = explained.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const featuredArticle = filteredExplained.length > 0 ? filteredExplained[0] : null;
  const otherArticles = filteredExplained.slice(1);

  return (
    <div className="bg-gradient-to-b from-purple-50 to-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-extrabold text-purple-900">The Explained Series</h1>
          <p className="text-lg md:text-xl text-gray-600 mt-4 max-w-3xl mx-auto">
            Complex topics, broken down. We provide clear, concise explanations to help you understand the world around you.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12 max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search for an explanation..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 text-lg bg-white/70 border-2 border-purple-200 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
            />
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Featured Article */}
          {featuredArticle && (
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-purple-800 mb-6 pb-2 border-b-4 border-purple-300">Featured</h2>
              <Link href={`/explained/${featuredArticle.slug}`}>
                <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden">
                  <div className="relative h-80">
                    <Image
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      layout="fill"
                      objectFit="cover"
                      className="group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-3xl font-bold text-purple-900 mb-3">{featuredArticle.title}</h3>
                    <p className="text-lg text-gray-600 mb-4">{featuredArticle.excerpt}</p>
                    <div className="flex items-center font-semibold text-purple-600 group-hover:text-purple-800 transition-colors duration-300">
                      <span>Read more</span>
                      <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Other Articles */}
          {otherArticles.length > 0 && (
            <div>
              <h2 className="text-3xl font-bold text-purple-800 mb-6 pb-2 border-b-4 border-purple-300">More to Explore</h2>
              <div className="space-y-8">
                {otherArticles.map((article) => (
                  <Link key={article.id} href={`/explained/${article.slug}`}>
                    <div className="group bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-start space-x-6">
                      <div className="flex-shrink-0">
                        <Image
                          src={article.image}
                          alt={article.title}
                          width={128}
                          height={128}
                          objectFit="cover"
                          className="rounded-lg"
                        />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-purple-900 mb-1 group-hover:text-purple-700 transition-colors duration-300">{article.title}</h4>
                        <p className="text-gray-600 text-sm line-clamp-2">{article.excerpt}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {filteredExplained.length === 0 && (
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold text-gray-700">No results found</h2>
            <p className="text-gray-500 mt-2">Try a different search term.</p>
          </div>
        )}

      </div>
    </div>
  );
}
