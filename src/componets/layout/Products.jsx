import { getProducts } from '@/actions/server/products';
import React from 'react';
import ProductsCard from '../productcard/ProductsCard';

const Products = async () => {
  const products = JSON.parse(JSON.stringify(await getProducts()));

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8">
        {products?.map((product) => (
          <ProductsCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;
