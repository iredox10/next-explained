'use client';

import { useState, useMemo } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import seriesData from '@/data/series.json';

const ITEMS_PER_PAGE = 10;

export default function AdminSeriesPage() {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);

  if (!user) return null;

  const totalPages = Math.ceil(seriesData.length / ITEMS_PER_PAGE);
  const currentSeries = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return seriesData.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [currentPage]);

  const handlePreviousPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Series Management</h1>
        <Link href="/admin/series/new" className="flex items-center px-4 py-2 font-bold text-white bg-purple-600 rounded-md hover:bg-purple-700">
          <PlusCircle className="mr-2" /> New Series
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600 uppercase tracking-wider">Title</th>
              <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600 uppercase tracking-wider">Slug</th>
              <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600 uppercase tracking-wider">Articles Count</th>
              <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {currentSeries.map(series => (
              <tr key={series.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-4">{series.title}</td>
                <td className="py-3 px-4">{series.slug}</td>
                <td className="py-3 px-4">{series.articles.length}</td>
                <td className="py-3 px-4 flex items-center space-x-4">
                  <Link href={`/admin/series/edit/${series.id}`} className="text-purple-600 hover:text-purple-800">
                    <Edit size={18} />
                  </Link>
                  <button onClick={() => alert('Delete functionality not implemented for series.')} className="text-red-500 hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-4">
        <button
          onClick={handlePreviousPage}
          disabled={currentPage === 1}
          className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700 disabled:opacity-50"
        >
          Previous
        </button>
        <span className="text-sm text-gray-700">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}