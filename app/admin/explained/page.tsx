'use client';

import { useState, useMemo } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import explainedData from '@/data/explained.json';
import usersData from '@/data/users.json';

const ITEMS_PER_PAGE = 10;

export default function AdminExplainedPage() {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);

  if (!user) return null;

  const explainedWithAuthors = explainedData.map(explained => {
    const author = usersData.find(u => u.name === explained.author);
    return { ...explained, authorName: author ? author.name : 'Unknown' };
  });

  const totalPages = Math.ceil(explainedWithAuthors.length / ITEMS_PER_PAGE);
  const currentExplained = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return explainedWithAuthors.slice(startIndex, startIndex + ITEMS_PER_PAGE);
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
        <h1 className="text-3xl font-bold text-gray-800">Explained Article Management</h1>
        <Link href="/admin/explained/new" className="flex items-center px-4 py-2 font-bold text-white bg-purple-600 rounded-md hover:bg-purple-700">
          <PlusCircle className="mr-2" /> New Explained Article
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600 uppercase tracking-wider">Title</th>
              <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600 uppercase tracking-wider">Author</th>
              <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600 uppercase tracking-wider">Date</th>
              <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {currentExplained.map(explained => (
              <tr key={explained.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-4">{explained.title}</td>
                <td className="py-3 px-4">{explained.authorName}</td>
                <td className="py-3 px-4">{explained.date}</td>
                <td className="py-3 px-4 flex items-center space-x-4">
                  <Link href={`/admin/explained/edit/${explained.id}`} className="text-purple-600 hover:text-purple-800">
                    <Edit size={18} />
                  </Link>
                  <button onClick={() => alert('Delete functionality not implemented for explained articles.')} className="text-red-500 hover:text-red-700">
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