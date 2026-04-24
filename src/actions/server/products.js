'use server';

import { dbConnect } from '@/lib/dbconnect';
import { ObjectId } from 'mongodb';

export const getProducts = async () => {
  const products = await dbConnect('products').find({}).toArray();
  return products;
};

export const getSingleProduct = async (id) => {
  const query = { _id: new ObjectId(id) };
  const product = await dbConnect('products').findOne(query);
  return product || {};
};
