
import { ReactNode } from 'react';

interface ContentCardProps {
  children: ReactNode;
  className?: string;
}

const ContentCard = ({ children, className = '' }: ContentCardProps) => {
  return (
    <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-purple-200/50 overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-purple-300 ${className}`}>
      <div className="p-6 sm:p-8">
        {children}
      </div>
    </div>
  );
};

export default ContentCard;
