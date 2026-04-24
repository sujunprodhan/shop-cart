import { getProducts } from '@/actions/server/products';
import React from 'react';
import ProductsCard from '../productcard/ProductsCard';

const Products = async () => {
  const products =  JSON.parse(JSON.stringify(await getProducts()))

  
  return (
    <div className="mt-20">
      <h1 className='text-5xl font-bold flex justify-center items-center mb-20'>All Product</h1>
      <div className="grid md:grid-cols-3 gap-5 ">
        {products?.map((product) => (
          <ProductsCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;