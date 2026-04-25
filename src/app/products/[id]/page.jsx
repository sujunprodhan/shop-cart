import { getSingleProduct } from '@/actions/server/products';
import React from 'react';

const ProductDetails = async ({ params }) => {
  const { id } = params;

  return (
    <div>
      <h1>Details</h1>
    </div>
  );
};

export default ProductDetails;
