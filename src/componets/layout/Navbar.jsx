'use client';
import { SearchIcon, Menu, X, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import Navlink from './buttons/Navlink';

const Navbar = () => {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add scroll listener to make navbar solid when scrolling past hero banner
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navBackground = (isHome && !scrolled)
    ? 'absolute top-0 left-0 w-full z-50 bg-transparent py-5'
    : 'sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm py-4';

  const logoColor = (isHome && !scrolled) ? 'text-white' : 'text-gray-900';
  const iconColor = (isHome && !scrolled) ? 'text-white hover:text-green-400' : 'text-gray-600 hover:text-green-600';
  const loginTextColor = (isHome && !scrolled) ? 'text-white hover:text-green-400' : 'text-gray-600 hover:text-green-600';
  const mobileMenuBg = (isHome && !scrolled) ? 'bg-slate-900/95 backdrop-blur-md border-slate-800' : 'bg-white border-gray-100 shadow-xl';
  const mobileMenuText = (isHome && !scrolled) ? 'text-white' : 'text-gray-800';

  const nav = (
    <>
      <li>
        <Navlink href={'/'}>Home</Navlink>
      </li>
      <li>
        <Navlink href={'/about'}>About</Navlink>
      </li>
      <li>
        <Navlink href={'/products'}>Product</Navlink>
      </li>
      <li>
        <Navlink href={'/contact'}>Contact</Navlink>
      </li>
    </>
  );

  return (
    <nav className={`transition-all duration-300 ${navBackground}`}>
      <div className="w-11/12 md:max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <h1 className={`text-2xl font-black tracking-tight ${logoColor} transition-colors`}>
              Shop<span className="text-green-500">Cart</span>
            </h1>
          </Link>

          {/* Desktop Menu */}
          <div>
            <ul className={`hidden md:flex items-center gap-8 list-none border px-6 py-2.5 rounded-full backdrop-blur-md transition-colors duration-300 ${
              isHome && !scrolled ? 'border-white/20 bg-white/10' : 'border-gray-200 bg-gray-50/50 shadow-sm'
            }`}>
              {nav}
            </ul>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-5">
            <SearchIcon className={`hidden md:block w-5 h-5 cursor-pointer transition-colors ${iconColor}`} />
            <ShoppingCart className={`hidden md:block w-5 h-5 cursor-pointer transition-colors ${iconColor}`} />
            
            <div className="hidden md:flex gap-3 items-center">
              <Link
                href="/login"
                className={`font-semibold transition-colors px-3 py-2 ${loginTextColor}`}
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-full font-semibold transition duration-300 shadow-md hover:shadow-green-500/30"
              >
                Register
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button className={`md:hidden p-2 rounded-lg transition-colors ${iconColor}`} onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className={`md:hidden absolute top-full left-0 w-full border-t ${mobileMenuBg}`}>
            <div className="w-11/12 mx-auto py-5">
              <ul className="flex flex-col gap-4 list-none">
                {nav}
              </ul>
              <div className="flex flex-col gap-3 pt-5 mt-5 border-t border-gray-500/20">
                <Link
                  href="/login"
                  className={`font-semibold text-center py-2 ${mobileMenuText}`}
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  className="bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-full font-semibold text-center transition duration-300"
                >
                  Register
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
