import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-extrabold font-serif">Explained</h3>
            <p className="text-sm text-gray-400 mt-2">Understand the world.</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Sections</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/articles" className="hover:text-white">Articles</Link></li>
              <li><Link href="/series" className="hover:text-white">Series</Link></li>
              <li><Link href="/explained" className="hover:text-white">Explained</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              {/* Add social links here */}
            </div>
          </div>
        </div>
        <div className="text-center text-gray-500 text-sm mt-12 border-t border-gray-800 pt-8">
          &copy; {new Date().getFullYear()} Explained. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
