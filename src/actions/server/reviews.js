'use server';

import dbConnect from '@/lib/dbConnect';
import Product from '@/models/Product';
import { revalidatePath } from 'next/cache';

export async function addReview(productId, reviewData) {
  await dbConnect();

  const product = await Product.findById(productId);

  if (!product) {
    throw new Error('Product not found');
  }

  product.reviews.push({
    name: reviewData.name,
    rating: Number(reviewData.rating),
    comment: reviewData.comment,
  });

  const totalRatings = product.reviews.reduce((sum, review) => sum + review.rating, 0);

  product.ratings = (totalRatings / product.reviews.length).toFixed(1);

  await product.save();

  revalidatePath(`/products/${productId}`);

  return { success: true };
}
