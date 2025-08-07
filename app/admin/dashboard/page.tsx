'use client';

import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import articles from '@/data/articles_admin.json';
import users from '@/data/users.json';

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) {
    return null; // Or a loading spinner
  }

  const userArticles = articles.filter(a => a.authorId === user.id).slice(0, 5);
  const pendingArticles = articles.filter(a => a.status === 'PENDING_REVIEW');
  const totalPublished = articles.filter(a => a.status === 'PUBLISHED').length;
  const totalAuthors = users.filter(u => u.role === 'AUTHOR').length;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Welcome back, {user.name}!</h1>
      
      {user.role === 'ADMIN' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-6 bg-white rounded-lg shadow">
            <h2 className="text-xl font-bold">{pendingArticles.length}</h2>
            <p className="text-gray-600">Articles Pending Review</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow">
            <h2 className="text-xl font-bold">{totalPublished}</h2>
            <p className="text-gray-600">Total Published Articles</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow">
            <h2 className="text-xl font-bold">{totalAuthors}</h2>
            <p className="text-gray-600">Total Authors</p>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Your Recent Articles</h2>
        <Link href="/admin/articles/new" className="px-4 py-2 font-bold text-white bg-purple-600 rounded-md hover:bg-purple-700">
          + New Article
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow">
        <ul>
          {userArticles.map(article => (
            <li key={article.id} className="flex justify-between items-center p-4 border-b last:border-b-0">
              <div>
                <Link href={`/admin/articles/edit/${article.id}`} className="font-semibold text-purple-700 hover:underline">
                  {article.title}
                </Link>
                <span className={`ml-4 px-2 py-1 text-xs font-semibold rounded-full ${
                  article.status === 'PUBLISHED' ? 'bg-green-100 text-green-800' :
                  article.status === 'PENDING_REVIEW' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {article.status.replace('_', ' ')}
                </span>
              </div>
              <span className="text-sm text-gray-500">{article.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
