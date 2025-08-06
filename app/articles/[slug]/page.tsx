import articles from '@/data/articles.json';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  return (
    <article>
      <header className="relative h-[60vh] w-full">
        <Image
          src={article.image}
          alt={article.title}
          layout="fill"
          objectFit="cover"
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></div>
        <div className="relative z-10 flex flex-col justify-end h-full p-8 md:p-12 text-white">
          <Link href="/articles" className="text-white hover:underline mb-4 inline-block self-start">
            &larr; Back to Articles
          </Link>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">{article.title}</h1>
          <div className="text-lg">
            <span>By {article.author}</span>
            <span className="mx-2">|</span>
            <span>Published on {article.date}</span>
          </div>
        </div>
      </header>

      <div className="bg-white">
        <div className="max-w-4xl mx-auto py-12 px-4">
          <p className="text-2xl text-gray-600 leading-relaxed font-serif italic mb-12 border-l-4 border-blue-500 pl-6">
            {article.excerpt}
          </p>
          <div
            className="prose lg:prose-xl max-w-none text-gray-800"
            dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br />') }}
          />
        </div>
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}
