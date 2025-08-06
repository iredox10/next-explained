import { CheckCircle } from 'lucide-react';

interface KeyTakeawaysCardProps {
  takeaways: string[];
}

const KeyTakeawaysCard = ({ takeaways }: KeyTakeawaysCardProps) => {
  if (!takeaways || takeaways.length === 0) {
    return null;
  }

  return (
    <div className="bg-purple-100/50 border-l-4 border-purple-500 rounded-r-lg p-6 sm:p-8 my-12">
      <h2 className="text-2xl font-bold text-purple-900 mb-4">Key Takeaways</h2>
      <ul className="space-y-3">
        {takeaways.map((item, index) => (
          <li key={index} className="flex items-start">
            <CheckCircle className="flex-shrink-0 h-6 w-6 text-purple-500 mr-3 mt-1" />
            <span className="text-lg text-gray-800">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default KeyTakeawaysCard;