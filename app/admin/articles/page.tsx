'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import articlesData from '@/data/articles_admin.json';
import usersData from '@/data/users.json';

export default function ArticlesPage() {
  const { user } = useAuth();
  const [filter, setFilter] = useState('ALL');

  if (!user) return null;

  const articlesWithAuthors = articlesData.map(article => {
    const author = usersData.find(u => u.id === article.authorId);
    return { ...article, authorName: author ? author.name : 'Unknown' };
  });

  const userArticles = user.role === 'ADMIN' 
    ? articlesWithAuthors 
    : articlesWithAuthors.filter(a => a.authorId === user.id);

  const filteredArticles = userArticles.filter(article => {
    if (filter === 'ALL') return true;
    return article.status === filter;
  });

  const statusFilters = ['ALL', 'PUBLISHED', 'PENDING_REVIEW', 'DRAFT'];

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Article Management</h1>
        <Link href="/admin/articles/new" className="flex items-center px-4 py-2 font-bold text-white bg-purple-600 rounded-md hover:bg-purple-700">
          <PlusCircle className="mr-2" /> New Article
        </Link>
      </div>

      <div className="mb-4 border-b border-gray-200">
        <nav className="-mb-px flex space-x-6">
          {statusFilters.map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`py-3 px-1 border-b-2 font-medium text-sm ${
                filter === status
                  ? 'border-purple-500 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {status.replace('_', ' ')}
            </button>
          ))}
        </nav>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600 uppercase tracking-wider">Title</th>
              {user.role === 'ADMIN' && <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600 uppercase tracking-wider">Author</th>}
              <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600 uppercase tracking-wider">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600 uppercase tracking-wider">Date</th>
              <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {filteredArticles.map(article => (
              <tr key={article.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-4">{article.title}</td>
                {user.role === 'ADMIN' && <td className="py-3 px-4">{article.authorName}</td>}
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    article.status === 'PUBLISHED' ? 'bg-green-100 text-green-800' :
                    article.status === 'PENDING_REVIEW' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-200 text-gray-800'
                  }`}>
                    {article.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="py-3 px-4">{article.date}</td>
                <td className="py-3 px-4 flex items-center space-x-4">
                  <Link href={`/admin/articles/edit/${article.id}`} className="text-purple-600 hover:text-purple-800">
                    <Edit size={18} />
                  </Link>
                  <button onClick={() => alert('Delete functionality not implemented.')} className="text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
