'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductsCard from './ProductsCard';

const PRODUCTS_PER_PAGE = 3;

const RelatedProducts = ({ products = [] }) => {
  const [page, setPage] = useState(0);

  if (!products.length) return null;

  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
  const start = page * PRODUCTS_PER_PAGE;
  const visibleProducts = products.slice(start, start + PRODUCTS_PER_PAGE);

  return (
    <section className="max-w-7xl mx-auto mt-16 px-4 sm:px-6 lg:px-8 pb-16">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-green-100 p-2 rounded-xl">
            <Sparkles className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Related Products
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">
              You might also like these items
            </p>
          </div>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="p-2.5 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-green-50 hover:text-green-600 hover:border-green-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
              aria-label="Previous products"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <span className="text-sm font-semibold text-gray-500 min-w-[60px] text-center">
              {page + 1} / {totalPages}
            </span>

            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page === totalPages - 1}
              className="p-2.5 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-green-50 hover:text-green-600 hover:border-green-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
              aria-label="Next products"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-green-200 via-gray-200 to-transparent mb-8 rounded-full" />

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProducts.map((product) => (
          <ProductsCard key={product._id?.toString()} product={product} />
        ))}
      </div>

      {/* Page Dots (mobile-friendly) */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === page
                  ? 'w-8 bg-green-500'
                  : 'w-2.5 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Page ${i + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default RelatedProducts;
