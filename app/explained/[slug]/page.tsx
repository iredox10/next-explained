import explained from '@/data/explained.json';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function ExplainedArticlePage({ params }: { params: { slug: string } }) {
  const article = explained.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const contentCards = article.content.split('\n\n');

  return (
    <article className="bg-purple-50">
      <header className="relative h-[50vh] w-full">
        <Image
          src={article.image}
          alt={article.title}
          layout="fill"
          objectFit="cover"
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-purple-900 bg-opacity-50"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full p-8 text-white text-center">
          <Link href="/explained" className="text-white hover:underline mb-4">
            &larr; Back to Explained
          </Link>
          <h1 className="text-5xl md:text-7xl font-extrabold font-serif">{article.title}</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto py-12 px-4">
        <p className="text-2xl text-purple-800 leading-relaxed font-serif italic mb-12 text-center">
          {article.excerpt}
        </p>

        <div className="space-y-8">
          {contentCards.map((card, index) => (
            <div key={index} className="bg-white shadow-xl rounded-lg p-8 border-t-8 border-purple-500 transform hover:scale-105 transition-transform duration-300">
              <p className="text-xl text-gray-800 leading-loose">{card}</p>
            </div>
          ))}
        </div>

        <footer className="mt-12 text-center text-md text-gray-500">
          <p>
            <span>By {article.author}</span>
            <span className="mx-2">|</span>
            <span>Published on {article.date}</span>
          </p>
        </footer>
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  return explained.map((article) => ({
    slug: article.slug,
  }));
}
