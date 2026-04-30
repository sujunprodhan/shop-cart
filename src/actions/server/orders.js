'use server';

import { dbConnect } from '@/lib/dbconnect';
import { ObjectId } from 'mongodb';

export const postOrder = async (orderData) => {
  try {
    const ordersCollection = await dbConnect('orders');
    
    const result = await ordersCollection.insertOne({
      ...orderData,
      status: 'pending',
      createdAt: new Date(),
    });

    return {
      success: true,
      message: 'Order placed successfully',
      orderId: result.insertedId.toString(),
    };
  } catch (error) {
    console.error('Error placing order:', error);
    return {
      success: false,
      message: 'Failed to place order',
    };
  }
};

export const getUserOrders = async (userEmail) => {
  try {
    const ordersCollection = await dbConnect('orders');
    const orders = await ordersCollection.find({ userEmail }).sort({ createdAt: -1 }).toArray();
    
    return JSON.parse(JSON.stringify(orders));
  } catch (error) {
    console.error('Error fetching orders:', error);
    return [];
  }
};

export const getAllOrders = async () => {
  try {
    const ordersCollection = await dbConnect('orders');
    const orders = await ordersCollection.find({}).sort({ createdAt: -1 }).toArray();
    
    return JSON.parse(JSON.stringify(orders));
  } catch (error) {
    console.error('Error fetching all orders:', error);
    return [];
  }
};

export const updateOrderStatus = async (orderId, newStatus) => {
  try {
    const ordersCollection = await dbConnect('orders');
    await ordersCollection.updateOne(
      { _id: new ObjectId(orderId) },
      { $set: { status: newStatus } }
    );
    
    return { success: true, message: `Order updated to ${newStatus}` };
  } catch (error) {
    console.error('Error updating order status:', error);
    return { success: false, message: 'Failed to update order status' };
  }
};
