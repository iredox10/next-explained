import SeriesCard from '@/components/SeriesCard';
import series from '@/data/series.json';

export default function SeriesPage() {
  return (
    <div>
      <h1 className="text-5xl font-extrabold font-serif mb-12 text-center">All Series</h1>
      <div className="space-y-16">
        {series.map((s) => (
          <SeriesCard key={s.id} series={s} />
        ))}
      </div>
    </div>
  );
}
