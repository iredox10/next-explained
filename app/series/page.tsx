import SeriesCard from '@/components/SeriesCard';
import Pagination from '@/components/Pagination';
import allSeries from '@/data/series.json';

const SERIES_PER_PAGE = 3;

export default function SeriesPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = Math.ceil(allSeries.length / SERIES_PER_PAGE);

  const paginatedSeries = allSeries.slice(
    (currentPage - 1) * SERIES_PER_PAGE,
    currentPage * SERIES_PER_PAGE
  );

  return (
    <div>
      <h1 className="text-5xl font-extrabold font-serif mb-12 text-center">All Series</h1>
      <div className="space-y-16">
        {paginatedSeries.map((s) => (
          <SeriesCard key={s.id} series={s} />
        ))}
      </div>
      <Pagination totalPages={totalPages} />
    </div>
  );
}
