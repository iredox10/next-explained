'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

interface PaginationProps {
  totalPages: number;
}

const Pagination = ({ totalPages }: PaginationProps) => {
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNumber.toString());
    return `/series?${params.toString()}`;
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    // Logic to render a limited set of page numbers if there are many pages
    // For now, we'll keep it simple
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(
        <Link
          key={i}
          href={createPageURL(i)}
          className={`px-4 py-2 mx-1 rounded-md text-sm font-medium ${
            currentPage === i
              ? 'bg-green-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          {i}
        </Link>
      );
    }
    return pageNumbers;
  };

  return (
    <div className="flex justify-center items-center mt-12">
      <Link
        href={createPageURL(currentPage - 1)}
        className={`px-4 py-2 rounded-md text-sm font-medium ${
          currentPage <= 1 ? 'pointer-events-none text-gray-400' : 'bg-white text-gray-700 hover:bg-gray-100'
        }`}
        aria-disabled={currentPage <= 1}
      >
        Previous
      </Link>

      <div className="hidden md:flex">
        {renderPageNumbers()}
      </div>

      <Link
        href={createPageURL(currentPage + 1)}
        className={`px-4 py-2 rounded-md text-sm font-medium ${
          currentPage >= totalPages ? 'pointer-events-none text-gray-400' : 'bg-white text-gray-700 hover:bg-gray-100'
        }`}
        aria-disabled={currentPage >= totalPages}
      >
        Next
      </Link>
    </div>
  );
};

export default Pagination;
