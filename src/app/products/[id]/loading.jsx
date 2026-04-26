import React from 'react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function LoadingProductDetails() {
  return (
    <div className="min-h-screen bg-gray-50 py-5 px-4 sm:px-6 lg:px-8 animate-pulse">
      <div className="max-w-7xl mx-auto">
        {/* Back Button Skeleton */}
        <div className="inline-flex items-center mb-8">
          <ArrowLeft className="w-4 h-4 mr-2 text-gray-300" />
          <div className="h-4 bg-gray-200 rounded w-24"></div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="flex flex-col lg:flex-row">
            {/* Image Gallery Section Skeleton */}
            <div className="lg:w-1/2 p-3 lg:p-12 bg-gray-50/50 flex items-center justify-center">
              <div className="w-full max-w-7xl mt-5 h-125 aspect-square rounded-2xl bg-gray-200"></div>
            </div>

            {/* Product Info Section Skeleton */}
            <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
              <div className="mb-8">
                {/* Title */}
                <div className="h-10 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-10 bg-gray-200 rounded w-1/2 mb-6"></div>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="h-8 bg-gray-200 rounded-full w-20"></div>
                  <div className="h-4 bg-gray-200 rounded w-24"></div>
                  <div className="h-8 bg-gray-200 rounded-full w-24"></div>
                </div>

                {/* Price */}
                <div className="flex items-end gap-4 mb-8">
                  <div className="h-12 bg-gray-200 rounded w-32"></div>
                  <div className="h-6 bg-gray-200 rounded w-20 mb-1"></div>
                </div>
              </div>

              {/* Action Buttons Skeleton */}
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <div className="flex-1 h-16 bg-gray-200 rounded-xl"></div>
                <div className="flex-1 h-16 bg-gray-200 rounded-xl"></div>
              </div>

              {/* Trust Badges Skeleton */}
              <div className="grid grid-cols-2 gap-4 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-xl"></div>
                  <div className="h-4 bg-gray-200 rounded w-24"></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-xl"></div>
                  <div className="h-4 bg-gray-200 rounded w-32"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs Skeleton */}
      <div className="max-w-7xl mx-auto mt-10">
        <div className="h-64 bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
          <div className="flex gap-4 mb-8">
            <div className="h-10 bg-gray-200 rounded-full w-32"></div>
            <div className="h-10 bg-gray-200 rounded-full w-32"></div>
          </div>
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
