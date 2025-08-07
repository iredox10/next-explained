
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const Pagination = ({ totalPages, currentPage = 1 }: { totalPages: number, currentPage?: number }) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="flex justify-center items-center space-x-4 mt-16">
      {currentPage > 1 && (
        <Link href={`/series?page=${currentPage - 1}`}>
          <div className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-100">
            <ArrowLeft size={16} className="mr-2" />
            <span>Previous</span>
          </div>
        </Link>
      )}

      {pages.map(page => (
        <Link key={page} href={`/series?page=${page}`}>
          <div className={`px-4 py-2 rounded-lg ${currentPage === page ? 'bg-purple-600 text-white' : 'bg-white border border-gray-300 hover:bg-gray-100'}`}>
            {page}
          </div>
        </Link>
      ))}

      {currentPage < totalPages && (
        <Link href={`/series?page=${currentPage + 1}`}>
          <div className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-100">
            <span>Next</span>
            <ArrowRight size={16} className="ml-2" />
          </div>
        </Link>
      )}
    </nav>
  );
};

export default Pagination;
