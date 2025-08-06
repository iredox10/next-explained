import { ReactNode } from 'react';

interface ExplainedContentCardProps {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  isLast?: boolean;
}

const ExplainedContentCard = ({ icon, title, children, isLast = false }: ExplainedContentCardProps) => {
  return (
    <div className="flex">
      {/* Left side: Icon and connecting line */}
      <div className="flex flex-col items-center mr-8">
        <div className="bg-purple-600 text-white rounded-full h-16 w-16 flex items-center justify-center">
          {icon}
        </div>
        {!isLast && <div className="w-0.5 h-full bg-purple-200 mt-4"></div>}
      </div>

      {/* Right side: Content */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-12 flex-grow transform hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
        <h2 className="text-3xl font-bold font-serif mb-4 text-purple-900">{title}</h2>
        <div className="prose prose-lg max-w-none text-gray-700">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ExplainedContentCard;
