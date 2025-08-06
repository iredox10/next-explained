import Link from 'next/link';
import { Twitter, Instagram, Linkedin, Send } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Branding and Socials */}
          <div className="lg:col-span-4">
            <div className="mb-6">
              <Logo />
            </div>
            <p className="text-gray-400 max-w-xs mb-6">
              Clear, concise, and engaging explanations of the world's most complex topics.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Twitter size={20} />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Instagram size={20} />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Linkedin size={20} />
              </Link>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-lg mb-4 tracking-wider uppercase text-gray-400">Navigate</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="hover:text-purple-300 transition-colors">Home</Link></li>
              <li><Link href="/articles" className="hover:text-purple-300 transition-colors">Articles</Link></li>
              <li><Link href="/series" className="hover:text-purple-300 transition-colors">Series</Link></li>
              <li><Link href="/explained" className="hover:text-purple-300 transition-colors">Explained</Link></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-lg mb-4 tracking-wider uppercase text-gray-400">Legal</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="hover:text-purple-300 transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-purple-300 transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-purple-300 transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-purple-300 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-4">
            <h3 className="font-bold text-lg mb-4 tracking-wider uppercase text-gray-400">Stay Updated</h3>
            <p className="text-gray-400 mb-4">
              Get the latest articles and explainers delivered straight to your inbox.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 bg-white/10 rounded-l-lg border-0 focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-400"
              />
              <button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 transition-colors px-4 py-3 rounded-r-lg"
              >
                <Send size={24} />
              </button>
            </form>
          </div>
        </div>

        <div className="text-center text-gray-500 text-sm mt-16 border-t border-white/10 pt-8">
          &copy; {new Date().getFullYear()} Explained. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;