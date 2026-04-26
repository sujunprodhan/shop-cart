import React from 'react';
import { Smartphone, Laptop, Watch, Headphones, Camera, Gamepad2 } from 'lucide-react';
import Link from 'next/link';

const ShopCategories = () => {
  const categories = [
    {
      id: 1,
      name: 'Smartphones',
      items: '120+ Products',
      icon: <Smartphone className="w-10 h-10 mb-4 text-slate-800" />,
      color: 'bg-blue-100/50 hover:bg-blue-200/50',
    },
    {
      id: 2,
      name: 'Laptops',
      items: '85+ Products',
      icon: <Laptop className="w-10 h-10 mb-4 text-slate-800" />,
      color: 'bg-purple-100/50 hover:bg-purple-200/50',
    },
    {
      id: 3,
      name: 'Smart Watches',
      items: '60+ Products',
      icon: <Watch className="w-10 h-10 mb-4 text-slate-800" />,
      color: 'bg-green-100/50 hover:bg-green-200/50',
    },
    {
      id: 4,
      name: 'Audio',
      items: '150+ Products',
      icon: <Headphones className="w-10 h-10 mb-4 text-slate-800" />,
      color: 'bg-yellow-100/50 hover:bg-yellow-200/50',
    },
    {
      id: 5,
      name: 'Cameras',
      items: '45+ Products',
      icon: <Camera className="w-10 h-10 mb-4 text-slate-800" />,
      color: 'bg-red-100/50 hover:bg-red-200/50',
    },
    {
      id: 6,
      name: 'Gaming',
      items: '95+ Products',
      icon: <Gamepad2 className="w-10 h-10 mb-4 text-slate-800" />,
      color: 'bg-indigo-100/50 hover:bg-indigo-200/50',
    },
  ];

  return (
    <div className="py-20 bg-gray-50/50">
      <div className="w-11/12 md:max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Shop by Category</h2>
            <p className="text-gray-500">Explore our wide range of products by category</p>
          </div>
          <Link href="/products" className="hidden md:inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors">
            View All Categories &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Link
              href="/products"
              key={category.id}
              className={`flex flex-col items-center justify-center p-6 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl cursor-pointer ${category.color}`}
            >
              {category.icon}
              <h3 className="font-bold text-gray-900 text-center mb-1">{category.name}</h3>
              <p className="text-xs text-gray-500 font-medium">{category.items}</p>
            </Link>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link href="/products" className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors">
            View All Categories &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ShopCategories;
