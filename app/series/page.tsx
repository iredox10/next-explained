
import FeaturedSeriesCard from '@/components/FeaturedSeriesCard';
import SeriesGridCard from '@/components/SeriesGridCard';
import Pagination from '@/components/Pagination';
import allSeries from '@/data/series.json';

const SERIES_PER_PAGE = 5; // We can show more cards per page with this design

export default function SeriesPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const currentPage = Number(searchParams?.page) || 1;
  
  const featuredSeries = allSeries[0];
  const otherSeries = allSeries.slice(1);
  
  const totalPages = Math.ceil(otherSeries.length / SERIES_PER_PAGE);

  const paginatedSeries = otherSeries.slice(
    (currentPage - 1) * SERIES_PER_PAGE,
    currentPage * SERIES_PER_PAGE
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center mb-12">
        <h1 className="text-5xl md:text-7xl font-extrabold text-purple-900">Our Series</h1>
        <p className="text-lg md:text-xl text-gray-600 mt-4 max-w-3xl mx-auto">
          Deep dives and comprehensive explorations into the topics that matter most.
        </p>
      </header>
      
      <FeaturedSeriesCard series={featuredSeries} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {paginatedSeries.map((s) => (
          <SeriesGridCard key={s.id} series={s} />
        ))}
      </div>
      
      <Pagination totalPages={totalPages} currentPage={currentPage} />
    </div>
  );
}
