import Image from 'next/image';

const SeriesHeader = ({ series }: { series: any }) => {
  const firstArticleImage = series.articles[0]?.image || '/placeholder.jpg';

  return (
    <header className="relative h-[60vh] rounded-b-3xl overflow-hidden text-white">
      <Image
        src={firstArticleImage}
        alt={series.title}
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 z-0 opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-purple-900/80 to-black/50 z-10"></div>
      <div className="relative z-20 flex flex-col justify-center items-center h-full text-center p-8">
        <p className="text-lg font-semibold uppercase tracking-wider text-purple-300 mb-2">
          Series
        </p>
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4 text-shadow-lg">
          {series.title}
        </h1>
        <p className="text-xl text-purple-100 font-light max-w-3xl mx-auto">
          A {series.articles.length}-part series exploring {series.title.toLowerCase()}.
        </p>
      </div>
    </header>
  );
};

export default SeriesHeader;