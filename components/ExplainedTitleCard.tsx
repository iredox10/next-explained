import Image from 'next/image';

interface ExplainedTitleCardProps {
  title: string;
  excerpt: string;
  image: string;
}

const ExplainedTitleCard = ({ title, excerpt, image }: ExplainedTitleCardProps) => {
  return (
    <div className="relative rounded-2xl overflow-hidden text-center text-white p-8 flex flex-col items-center justify-center h-[60vh] mb-16">
      <Image
        src={image}
        alt={title}
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 z-0"
      />
      <div className="absolute inset-0 bg-purple-900 bg-opacity-60"></div>
      <div className="relative z-10">
        <h1 className="text-6xl font-extrabold font-serif mb-4">{title}</h1>
        <p className="text-2xl font-serif italic">{excerpt}</p>
      </div>
    </div>
  );
};

export default ExplainedTitleCard;
