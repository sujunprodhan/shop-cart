'use client';
import {
  SearchIcon,
  Menu,
  X,
  ShoppingCart,
  LogOut,
  User,
  LayoutDashboard,
  ChevronDown,
  ShoppingBag,
} from 'lucide-react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { usePathname, useRouter } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import Navlink from './buttons/Navlink';
import { useCart } from '@/provider/CartProvider';
import Image from 'next/image';
import useAuthData from '@/hooks/useAuthData';

const Navbar = () => {
  const { data: session, status } = useSession();
  const { totalItems } = useCart();
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const user = session?.user || {};
  const authUser = useAuthData();
  console.log(authUser, 'Auth User Hook');

  const router = useRouter();

  // Add scroll listener to make navbar solid when scrolling past hero banner
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push('/');
    router.refresh();
  };

  const navBackground =
    isHome && !scrolled
      ? 'absolute top-0 left-0 w-full z-50 bg-transparent py-5'
      : 'sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm py-4';

  const logoColor = isHome && !scrolled ? 'text-white' : 'text-gray-900';
  const iconColor =
    isHome && !scrolled ? 'text-white hover:text-green-400' : 'text-gray-600 hover:text-green-600';
  const loginTextColor =
    isHome && !scrolled ? 'text-white hover:text-green-400' : 'text-gray-600 hover:text-green-600';
  const mobileMenuBg =
    isHome && !scrolled
      ? 'bg-slate-900/95 backdrop-blur-md border-slate-800'
      : 'bg-white border-gray-100 shadow-xl';
  const mobileMenuText = isHome && !scrolled ? 'text-white' : 'text-gray-800';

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
            <ul
              className={`hidden md:flex items-center gap-8 list-none border px-6 py-2.5 rounded-full backdrop-blur-md transition-colors duration-300 ${
                isHome && !scrolled
                  ? 'border-white/20 bg-white/10'
                  : 'border-gray-200 bg-gray-50/50 shadow-sm'
              }`}
            >
              {nav}
            </ul>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-5">
            <SearchIcon
              className={`hidden md:block w-5 h-5 cursor-pointer transition-colors ${iconColor}`}
            />
            <Link href="/cart" className="relative group cursor-pointer hidden md:block">
              <ShoppingCart className={`w-5 h-5 transition-colors ${iconColor}`} />
              {status === 'authenticated' && totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] font-bold w-4.5 h-4.5 flex items-center justify-center rounded-full border-2 border-white shadow-sm animate-in fade-in zoom-in duration-300">
                  {totalItems}
                </span>
              )}
            </Link>

            <div className="hidden md:flex gap-3 items-center">
              {status === 'loading' ? (
                <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse" />
              ) : status === 'authenticated' ? (
                <div className="relative">
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center gap-2 group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-full flex items-center justify-center border-2 border-green-500 shadow-sm group-hover:border-green-600 transition-all bg-green-50">
                      <User className="w-6 h-6 text-green-600" />
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${iconColor} ${profileDropdownOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-[60] animate-in fade-in zoom-in duration-200">
                      <div className="px-4 py-3 border-b border-gray-50 mb-2">
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">
                          Signed in as
                        </p>
                        <p className="text-sm font-bold text-gray-900 truncate">
                          {session.user?.name || session.user?.email}
                        </p>
                      </div>

                      <Link
                        href="/dashboard"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors"
                        onClick={() => setProfileDropdownOpen(false)}
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        Dashboard
                      </Link>

                      {(session?.user?.email?.includes('admin') ||
                        session?.user?.email?.includes('test') ||
                        session?.user?.email === 'sujunprodhan@gmail.com') && (
                        <Link
                          href="/admin/orders"
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                          onClick={() => setProfileDropdownOpen(false)}
                        >
                          <ShoppingBag className="w-4 h-4 text-purple-500" />
                          Admin Panel
                        </Link>
                      )}

                      <Link
                        href="/profile"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors"
                        onClick={() => setProfileDropdownOpen(false)}
                      >
                        <User className="w-4 h-4" />
                        My Profile
                      </Link>

                      <div className="h-px bg-gray-50 my-2" />

                      <button
                        onClick={() => {
                          handleLogout();
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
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
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`md:hidden p-2 rounded-lg transition-colors ${iconColor}`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className={`md:hidden absolute top-full left-0 w-full border-t ${mobileMenuBg}`}>
            <div className="w-11/12 mx-auto py-5">
              <ul className="flex flex-col gap-4 list-none">{nav}</ul>
              <div className="flex flex-col gap-3 pt-5 mt-5 border-t border-gray-500/20">
                {status === 'loading' ? (
                  <div className="flex items-center gap-3 px-2">
                    <div className="w-12 h-12 rounded-full bg-gray-200 animate-pulse" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-gray-200 rounded animate-pulse w-24" />
                      <div className="h-2 bg-gray-200 rounded animate-pulse w-32" />
                    </div>
                  </div>
                ) : status === 'authenticated' ? (
                  <>
                    <div className="flex items-center gap-3 px-2 mb-4">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-green-500 bg-green-50">
                        <User size={24} className="text-green-600" />
                      </div>
                      <div>
                        <p className={`text-sm font-bold ${mobileMenuText}`}>
                          {session.user?.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate max-w-[200px]">
                          {session.user?.email}
                        </p>
                      </div>
                    </div>

                    <Link
                      href="/dashboard"
                      className={`flex items-center gap-3 font-semibold py-3 px-2 rounded-xl hover:bg-green-500/10 transition-colors ${mobileMenuText}`}
                      onClick={() => setIsOpen(false)}
                    >
                      <LayoutDashboard size={20} className="text-green-500" />
                      Dashboard
                    </Link>
                    <div className="w-10 h-10 rounded-full border-2 border-green-500 bg-green-50 overflow-hidden flex items-center justify-center">
                      {session?.user?.image ? (
                        <Image
                          src={session.user.image}
                          alt="user"
                          width={40}
                          height={40}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-6 h-6 text-green-600" />
                      )}
                    </div>
                    {(session?.user?.email?.includes('admin') ||
                      session?.user?.email?.includes('test')) && (
                      <Link
                        href="/admin/orders"
                        className={`flex items-center gap-3 font-semibold py-3 px-2 rounded-xl hover:bg-purple-500/10 transition-colors ${mobileMenuText}`}
                        onClick={() => setIsOpen(false)}
                      >
                        <ShoppingBag size={20} className="text-purple-500" />
                        Admin Panel
                      </Link>
                    )}

                    <Link
                      href="/profile"
                      className={`flex items-center gap-3 font-semibold py-3 px-2 rounded-xl hover:bg-green-500/10 transition-colors ${mobileMenuText}`}
                      onClick={() => setIsOpen(false)}
                    >
                      <User size={20} className="text-green-500" />
                      My Profile
                    </Link>

                    <Link
                      href="/cart"
                      className={`flex items-center justify-between font-semibold py-3 px-2 rounded-xl hover:bg-green-500/10 transition-colors ${mobileMenuText}`}
                      onClick={() => setIsOpen(false)}
                    >
                      <div className="flex items-center gap-3">
                        <ShoppingCart size={20} className="text-green-500" />
                        My Cart
                      </div>
                      {totalItems > 0 && (
                        <span className="bg-green-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                          {totalItems}
                        </span>
                      )}
                    </Link>

                    <button
                      onClick={() => {
                        handleLogout();
                        setIsOpen(false);
                      }}
                      className="flex items-center gap-3 font-bold py-4 px-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors mt-2"
                    >
                      <LogOut size={20} />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className={`font-semibold text-center py-2 ${mobileMenuText}`}
                      onClick={() => setIsOpen(false)}
                    >
                      Log in
                    </Link>
                    <Link
                      href="/register"
                      className="bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-full font-semibold text-center transition duration-300"
                      onClick={() => setIsOpen(false)}
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
