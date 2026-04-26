import React from 'react';

const ProductSkeleton = () => {
  return (
    <div className="rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm flex flex-col h-full animate-pulse">
      {/* Image Section */}
      <div className="relative w-full h-64 bg-gray-100 p-6"></div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow space-y-4">
        {/* Rating and Sold */}
        <div className="flex items-center justify-between">
          <div className="h-6 bg-gray-200 rounded w-16"></div>
          <div className="h-4 bg-gray-200 rounded w-12"></div>
        </div>

        {/* Title */}
        <div className="space-y-2 mb-auto">
          <div className="h-5 bg-gray-200 rounded w-full"></div>
          <div className="h-5 bg-gray-200 rounded w-3/4"></div>
        </div>

        {/* Price & Action */}
        <div className="flex items-end justify-between mt-4 pt-4 border-t border-gray-50">
          <div className="space-y-2">
            <div className="h-3 bg-gray-200 rounded w-10"></div>
            <div className="h-8 bg-gray-200 rounded w-20"></div>
          </div>
          <div className="h-12 w-12 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductSkeleton;
