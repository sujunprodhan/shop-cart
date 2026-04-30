'use server';

import { collections, dbConnect } from '@/lib/dbconnect';
import { ObjectId } from 'mongodb';

export const getProducts = async () => {
  const products = await dbConnect(collections.PRODUCTS).find({}).toArray();
  return JSON.parse(JSON.stringify(products));
};

export const getSingleProduct = async (id) => {
  const query = { _id: new ObjectId(id) };
  const product = await dbConnect(collections.PRODUCTS).findOne(query);
  return JSON.parse(JSON.stringify(product || {}));
};

export const getRelatedProducts = async (currentId, limit = 8) => {
  const products = await dbConnect(collections.PRODUCTS)
    .find({ _id: { $ne: new ObjectId(currentId) } })
    .limit(limit)
    .toArray();
  return JSON.parse(JSON.stringify(products));
};
