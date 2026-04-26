import { getProducts } from '@/actions/server/products';
import React from 'react';
import ProductsCard from '../productcard/ProductsCard';

const Products = async () => {
  const products = JSON.parse(JSON.stringify(await getProducts()));

  return (
    <div className="mt-12 md:mt-20">
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-12 md:mb-16">
        All Products
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8">
        {products?.map((product) => (
          <ProductsCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;
