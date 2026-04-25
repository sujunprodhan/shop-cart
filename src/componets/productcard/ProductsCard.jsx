'use client';
import Image from 'next/image';
import React from 'react';
import { Heart } from 'lucide-react';
import Link from 'next/link';

const ProductsCard = ({ product }) => {
  const { title, image, review, price, sold } = product || {};

  return (
    <div className=" container mx-auto group relative rounded-2xl overflow-hidden border border-green-100 p-5 shadow-sm hover:shadow-2xl transition duration-300 bg-white">
      {/* Image Section */}
      <div className="relative overflow-hidden">
        <Image
          src={image}
          alt="product image"
          width={500}
          height={500}
          className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
        />

        {/* Wishlist Icon */}
        <button className="absolute top-3 right-3 bg-white/70 backdrop-blur-md p-2 rounded-full shadow hover:bg-white transition">
          <Heart size={18} className="text-gray-700 hover:text-red-500" />
        </button>

        {/* Badge */}
        <span className="absolute top-3 left-3 bg-black/80 text-white text-xs px-3 py-1 rounded-full backdrop-blur">
          {sold > 100 ? 'Best Seller' : 'New'}
        </span>

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
          <button className="bg-white text-black px-5 py-2 rounded-full font-medium hover:scale-105 transition">
            Quick View
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">{title}</h2>

        {/* Review */}
        <p className="text-sm text-gray-500">⭐ {review || 0} Reviews</p>

        {/* Price + Gradient Button */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-xl font-bold text-gray-900">${price}</span>

          <Link href={`/products/${product?._id}`}>
            <button className="px-4 py-2 text-sm text-white rounded-full bg-linear-to-r from-green-500 to-emerald-600 hover:opacity-90 transition">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductsCard;
