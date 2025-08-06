import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <nav className="flex justify-between items-center py-4">
          <Link href="/" className="text-3xl font-extrabold text-gray-900 font-serif">
            Explained
          </Link>
          <ul className="flex space-x-6 items-center">
            <li>
              <Link href="/articles" className="text-gray-600 hover:text-blue-600 transition-colors duration-300 pb-1 border-b-2 border-transparent hover:border-blue-600">
                Articles
              </Link>
            </li>
            <li>
              <Link href="/series" className="text-gray-600 hover:text-green-600 transition-colors duration-300 pb-1 border-b-2 border-transparent hover:border-green-600">
                Series
              </Link>
            </li>
            <li>
              <Link href="/explained" className="text-gray-600 hover:text-purple-600 transition-colors duration-300 pb-1 border-b-2 border-transparent hover:border-purple-600">
                Explained
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
