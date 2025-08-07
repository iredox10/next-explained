'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import articles from '@/data/articles_admin.json';

export default function FeaturedPage() {
  const { user } = useAuth();
  const router = useRouter();
  
  // Mock state for featured articles
  const [heroArticle, setHeroArticle] = useState('future-of-renewable-energy');
  const [latestArticles, setLatestArticles] = useState(['rise-of-ai', 'global-supply-chains-pressure']);

  useEffect(() => {
    if (user && user.role !== 'ADMIN') {
      router.push('/admin/dashboard');
    }
  }, [user, router]);

  if (!user || user.role !== 'ADMIN') {
    return <p>Access Denied</p>;
  }

  const publishedArticles = articles.filter(a => a.status === 'PUBLISHED');

  const handleSave = () => {
    console.log({
      heroArticle,
      latestArticles,
    });
    alert('Featured content saved! (Check console)');
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Featured Content</h1>
      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-bold mb-2">Homepage Hero</h2>
          <p className="text-sm text-gray-500 mb-4">Select the main article to feature on the homepage.</p>
          <select
            value={heroArticle}
            onChange={(e) => setHeroArticle(e.target.value)}
            className="w-full p-2 border-2 border-gray-200 rounded-md"
          >
            {publishedArticles.map(a => <option key={a.slug} value={a.slug}>{a.title}</option>)}
          </select>
        </div>
        <div>
          <h2 className="text-xl font-bold mb-2">Homepage Latest Articles</h2>
          <p className="text-sm text-gray-500 mb-4">Select articles to show in the 'Latest' section.</p>
          {/* This is a simplified multi-select. A real implementation would be more robust. */}
          <div className="space-y-2">
            {publishedArticles.map(a => (
              <label key={a.slug} className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={latestArticles.includes(a.slug)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setLatestArticles([...latestArticles, a.slug]);
                    } else {
                      setLatestArticles(latestArticles.filter(slug => slug !== a.slug));
                    }
                  }}
                  className="h-4 w-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                />
                <span>{a.title}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="pt-4">
          <button onClick={handleSave} className="px-6 py-2 font-bold text-white bg-purple-600 rounded-md hover:bg-purple-700">
            Save Featured Content
          </button>
        </div>
      </div>
    </div>
  );
}
