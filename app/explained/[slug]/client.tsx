'use client';

import ImmersiveHero from '@/components/ImmersiveHero';
import { motion } from 'framer-motion';

export default function ExplainedArticleClient({ article }: { article: any }) {
  const contentParagraphs = article.content.split('\n\n');

  return (
    <article>
      <ImmersiveHero
        title={article.title}
        image={article.image}
        author={article.author}
        date={article.date}
      />

      <div className="bg-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24"
        >
          <div className="prose prose-purple lg:prose-xl max-w-none text-gray-700 leading-relaxed">
            <p className="text-2xl lg:text-3xl font-serif italic text-gray-800 mb-12">
              {article.excerpt}
            </p>
            {contentParagraphs.map((paragraph: string, index: number) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </article>
  );
}
