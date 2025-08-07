'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, Sun, Moon } from 'lucide-react';
import Logo from './Logo';
import { useTheme } from '@/context/ThemeContext';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMenuOpen]);

  const navLinks = [
    { href: '/articles', label: 'Articles' },
    { href: '/series', label: 'Series' },
    { href: '/explained', label: 'Explained' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all bg-black/80 backdrop-blur-lg duration-300 
          ${isScrolled ? 'border-b border-gray-200/50 bg-white/80 backdrop-blur-lg' : ''
          }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Logo isScrolled={isScrolled} />

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <ul className="flex items-center space-x-2 rounded-full bg-black/5 px-2 py-1">
                {navLinks.map((link) => (
                  <li key={link.href} className="relative">
                    <Link href={link.href}>
                      <div className={`px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full ${!isScrolled ? 'text-white hover:text-purple-200' : 'text-gray-700 hover:text-purple-700'
                        } ${pathname.startsWith(link.href) ? '' : 'hover:bg-transparent'}`}>
                        {link.label}
                      </div>
                    </Link>
                    {pathname.startsWith(link.href) && (
                      <motion.div
                        layoutId="active-pill"
                        className="absolute inset-0 bg-purple-600 text-white rounded-full"
                        style={{ mixBlendMode: 'difference' }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      ></motion.div>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden md:flex items-center space-x-2">
              <button onClick={toggleTheme} className={`p-2 rounded-full transition-colors duration-300 ${isScrolled ? 'text-gray-700 hover:bg-gray-200' : 'text-white hover:bg-white/20'}`}>
                {theme === 'dark' ? <Sun size={22} /> : <Moon size={22} />}
              </button>
              <button className={`p-2 rounded-full transition-colors duration-300 ${isScrolled ? 'text-gray-700 hover:bg-gray-200' : 'text-white hover:bg-white/20'}`}>
                <Search size={22} />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-2">
              <button onClick={toggleTheme} className={isScrolled ? 'text-gray-800' : 'text-white'}>
                {theme === 'dark' ? <Sun size={28} /> : <Moon size={28} />}
              </button>
              <button onClick={() => setIsMenuOpen(true)} className={isScrolled ? 'text-gray-800' : 'text-white'}>
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-50 bg-white p-8 md:hidden"
          >
            <div className="flex justify-between items-center mb-16">
              <Logo isScrolled={true} isMenuOpen={true} />
              <button onClick={() => setIsMenuOpen(false)}>
                <X size={28} className="text-gray-800" />
              </button>
            </div>
            <nav className="flex flex-col space-y-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                >
                  <Link href={link.href}>
                    <div className="text-3xl font-bold text-gray-800 hover:text-purple-600" onClick={() => setIsMenuOpen(false)}>
                      {link.label}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
