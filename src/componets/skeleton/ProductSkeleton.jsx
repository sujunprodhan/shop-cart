import React from 'react';

const ProductSkeleton = () => {
  return (
    <div className="animate-pulse bg-white rounded-2xl border border-gray-100 p-4 space-y-4 shadow-sm">
      {/* Image */}
      <div className="w-full h-60 bg-gray-200 rounded-xl"></div>

      {/* Title */}
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>

      {/* Review */}
      <div className="h-3 bg-gray-200 rounded w-1/2"></div>

      {/* Price + Button */}
      <div className="flex items-center justify-between pt-2">
        <div className="h-5 bg-gray-200 rounded w-1/4"></div>
        <div className="h-8 bg-gray-200 rounded-full w-20"></div>
      </div>
    </div>
  );
};

export default ProductSkeleton;
