import React from 'react';
import Link from 'next/link';
import { Tag } from 'lucide-react';

const PromoBanner = () => {
  return (
    <div className="w-11/12 md:max-w-7xl mx-auto my-20">
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 shadow-2xl">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        
        <div className="relative px-6 py-16 md:py-20 md:px-16 flex flex-col md:flex-row items-center justify-between text-white text-center md:text-left z-10">
          <div className="max-w-2xl mb-8 md:mb-0">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-medium text-green-400 mb-6 border border-white/10">
              <Tag className="w-4 h-4" />
              Limited Time Offer
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
              Get <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">20% Off</span> Your First Purchase
            </h2>
            <p className="text-gray-300 text-lg max-w-xl mx-auto md:mx-0">
              Join our community today and receive an exclusive discount on our premium collection of electronics. Upgrade your tech now.
            </p>
          </div>
          
          <div className="flex-shrink-0">
            <Link 
              href="/products" 
              className="inline-block bg-white text-slate-900 font-bold px-8 py-4 rounded-full hover:bg-green-500 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]"
            >
              Shop the Sale
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromoBanner;
