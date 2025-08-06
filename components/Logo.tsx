
import Link from 'next/link';

const Logo = ({ isScrolled, isMenuOpen }: { isScrolled?: boolean, isMenuOpen?: boolean }) => {
  return (
    <Link href="/">
      <div className="flex items-center space-x-2">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`transition-colors duration-300 ${isScrolled || isMenuOpen ? 'text-purple-600' : 'text-white'}`}
        >
          <path
            d="M4 4H8V8H4V4Z"
            fill="currentColor"
            className="opacity-50"
          />
          <path
            d="M4 12H8V16H4V12Z"
            fill="currentColor"
          />
          <path
            d="M12 4H16V8H12V4Z"
            fill="currentColor"
          />
          <path
            d="M12 12H20V16H12V12Z"
            fill="currentColor"
            className="opacity-50"
          />
        </svg>
        <span className={`text-3xl font-extrabold font-serif transition-colors duration-300 ${isScrolled || isMenuOpen ? 'text-purple-900' : 'text-white'}`}>
          Explained
        </span>
      </div>
    </Link>
  );
};

export default Logo;
