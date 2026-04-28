import Products from '@/componets/layout/Products';
import ProductsHeroBanner from '@/componets/layout/ProductsHeroBanner';
import React from 'react';

const ProductPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <ProductsHeroBanner />
      <div className="w-11/12 md:max-w-7xl mx-auto py-10" id="products-section">
        <Products />
      </div>
    </div>
  );
};

export default ProductPage;