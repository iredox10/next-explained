import { CheckCircleIcon } from '@heroicons/react/24/solid';

interface KeyTakeawaysCardProps {
  takeaways: string[];
}

const KeyTakeawaysCard = ({ takeaways }: KeyTakeawaysCardProps) => {
  return (
    <div className="bg-purple-700 text-white rounded-2xl p-8 mt-12">
      <h2 className="text-3xl font-bold font-serif mb-6 text-center">Key Takeaways</h2>
      <ul className="space-y-4">
        {takeaways.map((takeaway, index) => (
          <li key={index} className="flex items-start">
            <CheckCircleIcon className="h-7 w-7 mr-4 text-green-400 flex-shrink-0" />
            <span className="text-lg">{takeaway}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default KeyTakeawaysCard;
