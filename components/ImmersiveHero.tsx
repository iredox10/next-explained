
import Image from 'next/image';

interface ImmersiveHeroProps {
  title: string;
  image: string;
  author: string;
  date: string;
}

const ImmersiveHero = ({ title, image, author, date }: ImmersiveHeroProps) => {
  return (
    <div className="relative h-[80vh] w-full text-white">
      {/* Background Image */}
      <Image
        src={image}
        alt={title}
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 z-0"
        priority
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent z-10"></div>

      {/* Content */}
      <div className="relative z-20 flex flex-col justify-end h-full p-8 md:p-12 lg:p-16">
        <div className="max-w-4xl">
          <p className="text-lg font-semibold uppercase tracking-wider text-purple-300 mb-2">
            Explained
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight mb-4 text-shadow-lg">
            {title}
          </h1>
          <div className="text-lg text-purple-100 font-light">
            <span>By {author}</span>
            <span className="mx-2">|</span>
            <span>{date}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImmersiveHero;
