'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import articlesData from '@/data/articles_admin.json';
import explainedData from '@/data/explained.json';
import seriesData from '@/data/series.json';

const FEATURED_CONTENT_KEY = 'featuredContent';

export default function FeaturedPage() {
  const { user } = useAuth();
  const router = useRouter();

  const [publishedArticles, setPublishedArticles] = useState([]);
  const [featuredContent, setFeaturedContent] = useState({
    hero: '',
    latest: [],
    explained: [],
    series: '',
  });

  useEffect(() => {
    if (user && user.role !== 'ADMIN') {
      router.push('/admin/dashboard');
    }
    
    const published = articlesData.filter(a => a.status === 'PUBLISHED');
    setPublishedArticles(published);

    const savedFeatured = localStorage.getItem(FEATURED_CONTENT_KEY);
    if (savedFeatured) {
      setFeaturedContent(JSON.parse(savedFeatured));
    } else {
      // Set initial defaults if nothing is saved
      setFeaturedContent({
        hero: published[0]?.slug || '',
        latest: published.slice(1, 4).map(a => a.slug),
        explained: explainedData.slice(0, 3).map(e => e.slug),
        series: seriesData[0]?.slug || '',
      });
    }
  }, [user, router]);

  const handleLatestChange = (slug: string) => {
    const latest = featuredContent.latest.includes(slug)
      ? featuredContent.latest.filter(s => s !== slug)
      : [...featuredContent.latest, slug];
    setFeaturedContent({ ...featuredContent, latest });
  };

  const handleExplainedChange = (slug: string) => {
    const explained = featuredContent.explained.includes(slug)
      ? featuredContent.explained.filter(s => s !== slug)
      : [...featuredContent.explained, slug];
    setFeaturedContent({ ...featuredContent, explained });
  };

  const handleSave = () => {
    localStorage.setItem(FEATURED_CONTENT_KEY, JSON.stringify(featuredContent));
    console.log('Saved Featured Content:', featuredContent);
    alert('Featured content selections have been saved!');
  };

  if (!user || user.role !== 'ADMIN') {
    return <p className="text-center p-8">Access Denied. Redirecting...</p>;
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Featured Content</h1>
        <button onClick={handleSave} className="px-6 py-2 font-bold text-white bg-purple-600 rounded-md hover:bg-purple-700">
          Save Selections
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Column 1 */}
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-bold mb-2">Homepage Hero</h2>
            <p className="text-sm text-gray-500 mb-4">Select the main article for the homepage hero section.</p>
            <select
              value={featuredContent.hero}
              onChange={(e) => setFeaturedContent({ ...featuredContent, hero: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              {publishedArticles.map((a: any) => <option key={a.slug} value={a.slug}>{a.title}</option>)}
            </select>
          </div>
          <div>
            <h2 className="text-xl font-bold mb-2">Featured Series</h2>
            <p className="text-sm text-gray-500 mb-4">Select the series to feature on the homepage.</p>
            <select
              value={featuredContent.series}
              onChange={(e) => setFeaturedContent({ ...featuredContent, series: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              {seriesData.map((s: any) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
            </select>
          </div>
        </div>

        {/* Column 2 */}
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-bold mb-2">Homepage Latest Articles</h2>
            <p className="text-sm text-gray-500 mb-4">Select which articles appear in the 'Latest Stories' grid.</p>
            <div className="space-y-2 max-h-60 overflow-y-auto p-3 border rounded-md bg-gray-50">
              {publishedArticles.map((a: any) => (
                <label key={a.slug} className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-100">
                  <input
                    type="checkbox"
                    checked={featuredContent.latest.includes(a.slug)}
                    onChange={() => handleLatestChange(a.slug)}
                    className="h-4 w-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                  />
                  <span>{a.title}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold mb-2">Featured 'Explained'</h2>
            <p className="text-sm text-gray-500 mb-4">Select which 'Explained' articles appear on the homepage.</p>
            <div className="space-y-2 max-h-60 overflow-y-auto p-3 border rounded-md bg-gray-50">
              {explainedData.map((e: any) => (
                <label key={e.slug} className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-100">
                  <input
                    type="checkbox"
                    checked={featuredContent.explained.includes(e.slug)}
                    onChange={() => handleExplainedChange(e.slug)}
                    className="h-4 w-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                  />
                  <span>{e.title}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
