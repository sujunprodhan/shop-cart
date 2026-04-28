import Image from 'next/image';
import Link from 'next/link';
import { Home, ChevronRight, Search, SlidersHorizontal } from 'lucide-react';

const ProductsHeroBanner = () => {
  return (
    <section className="relative w-full h-[360px] sm:h-[420px] md:h-[460px] overflow-hidden">
      {/* Background Image */}
      <Image
        src="/bg1.webp"
        alt="All Products Banner"
        fill
        className="object-cover object-center scale-105"
        priority
      />

      {/* Multi-layer overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/30 via-transparent to-emerald-900/20" />

      {/* Decorative top border glow */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent" />

      {/* Floating particles / dots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-16 left-[15%] w-2 h-2 bg-green-400/40 rounded-full animate-pulse" />
        <div className="absolute top-28 right-[20%] w-1.5 h-1.5 bg-emerald-300/30 rounded-full animate-pulse delay-700" />
        <div className="absolute bottom-24 left-[35%] w-1 h-1 bg-green-300/50 rounded-full animate-pulse delay-1000" />
        <div className="absolute top-20 right-[40%] w-2.5 h-2.5 bg-emerald-400/20 rounded-full animate-pulse delay-500" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-300/90 font-medium mb-6 bg-white/10 backdrop-blur-md border border-white/10 px-5 py-2 rounded-full">
          <Link
            href="/"
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
          <span className="text-green-400 font-semibold">Products</span>
        </nav>

        {/* Title */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white tracking-tight mb-3 drop-shadow-2xl">
          Our{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-emerald-400 to-green-300">
            Products
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-300 text-base sm:text-lg max-w-lg leading-relaxed drop-shadow">
          Explore our curated collection of premium products crafted for you
      </p>
      </div>

      {/* Bottom curved divider */}
      <div className="absolute -bottom-1 left-0 right-0">
        
      </div>
    </section>
  );
};

export default ProductsHeroBanner;
