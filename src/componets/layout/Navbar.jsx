'use client';
import { SearchIcon, Menu, X, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import React, { useState } from 'react';
import Navlink from './buttons/Navlink';

const Navbar = () => {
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
    </>
  );
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="md:w-11/12 mx-auto">
      <div className="flex items-center justify-between ">
        {/* Logo */}
        <h1 className="text-xl font-bold text-gray-800">
          Shop<span className="text-green-600">Cart</span>
        </h1>

        {/* Desktop Menu */}
        <div>
          <nav className="hidden md:flex items-center gap-4 list-none">{nav}</nav>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <SearchIcon className="hidden md:block w-5 h-5 cursor-pointer text-green-700 hover:text-green-600-500" />
          <ShoppingCart className="hidden md:block w-5 h-5 cursor-pointer text-green-700 hover:text-green-600-500" />
          <div className="flex gap-3">
            <Link
              href="/login"
              className="bg-green-500 px-4 py-2 rounded-full font-semibold text-white"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="hover:bg-green-500 hover:text-white px-4 py-2 rounded-full font-semibold text-green-500 border border-green-500 transition duration-300 "
            >
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && <div className="md:hidden px-5 pb-4 space-y-3 bg-white border-t">{nav}</div>}
    </header>
  );
};

export default Navbar;
