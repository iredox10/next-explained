import Link from 'next/link';
import Image from 'next/image';

interface ArticlePreviewCardProps {
  title: string;
  excerpt: string;
  author: string;
  date: string;
  slug: string;
  section: 'articles' | 'series' | 'explained';
  image: string;
}

const ArticlePreviewCard = ({ title, excerpt, author, date, slug, section, image }: ArticlePreviewCardProps) => {
  const sectionStyles = {
    articles: {
      tag: 'Article',
      tagColor: 'bg-blue-500',
    },
    series: {
      tag: 'Series',
      tagColor: 'bg-green-500',
    },
    explained: {
      tag: 'Explained',
      tagColor: 'bg-purple-500',
    },
  };

  const styles = sectionStyles[section] || sectionStyles.articles;

  return (
    <Link href={`/${section}/${slug}`} className="block group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
        <div className="relative h-48 w-full">
          <Image
            src={image}
            alt={title}
            layout="fill"
            objectFit="cover"
            className="group-hover:scale-105 transition-transform duration-300"
          />
          <div className={`absolute top-2 right-2 text-white text-xs font-bold px-2 py-1 rounded ${styles.tagColor}`}>
            {styles.tag}
          </div>
        </div>
        <div className="p-6 flex-grow flex flex-col">
          <h2 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
            {title}
          </h2>
          <p className="text-gray-600 mb-4 flex-grow">{excerpt}</p>
          <div className="text-sm text-gray-500 mt-auto">
            <span>By {author}</span>
            <span className="mx-2">|</span>
            <span>{date}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ArticlePreviewCard;
