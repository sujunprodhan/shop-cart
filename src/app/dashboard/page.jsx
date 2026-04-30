'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { getUserOrders } from '@/actions/server/orders';
import { Package, Clock, CheckCircle2, ChevronRight, ShoppingBag, User } from 'lucide-react';
import Image from 'next/image';

const DashboardPage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchOrders();
    }
  }, [status]);

  const fetchOrders = async () => {
    const data = await getUserOrders(session.user.email);
    setOrders(data);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const pendingOrders = orders.filter(o => o.status === 'pending');
  const paidOrders = orders.filter(o => o.status === 'paid');

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">User Dashboard</h1>
            <p className="text-gray-500 mt-1">Manage your orders and track your purchases.</p>
          </div>
          
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 px-6">
            <div className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-green-500 bg-green-50">
              <User size={24} className="text-green-600" />
            </div>
            <div>
              <p className="font-bold text-gray-900">{session.user?.name}</p>
              <p className="text-xs text-gray-400">{session.user?.email}</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5">
            <div className="p-3 bg-blue-50 rounded-2xl text-blue-600">
              <Package size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400">Total Orders</p>
              <p className="text-2xl font-black text-gray-900">{orders.length}</p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5">
            <div className="p-3 bg-yellow-50 rounded-2xl text-yellow-600">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400">Pending</p>
              <p className="text-2xl font-black text-gray-900">{pendingOrders.length}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5">
            <div className="p-3 bg-green-50 rounded-2xl text-green-600">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400">Completed</p>
              <p className="text-2xl font-black text-gray-900">{paidOrders.length}</p>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-50 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Recent Orders</h2>
            <button className="text-green-600 text-sm font-bold hover:underline">View All</button>
          </div>
          
          {orders.length === 0 ? (
            <div className="py-20 flex flex-col items-center justify-center">
              <ShoppingBag size={48} className="text-gray-200 mb-4" />
              <p className="text-gray-400 font-medium">No orders found yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50 text-gray-400 text-xs font-bold uppercase tracking-widest">
                    <th className="px-8 py-4">Order Details</th>
                    <th className="px-8 py-4">Status</th>
                    <th className="px-8 py-4">Amount</th>
                    <th className="px-8 py-4">Payment</th>
                    <th className="px-8 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50/30 transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center p-1.5">
                             {order.items?.[0]?.image ? (
                               <Image 
                                 src={order.items[0].image} 
                                 alt="product" 
                                 width={48} 
                                 height={48} 
                                 className="w-full h-full object-contain mix-blend-multiply" 
                               />
                             ) : (
                               <Package size={20} className="text-gray-400" />
                             )}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 text-sm mb-0.5">Order #{order._id.slice(-6).toUpperCase()}</p>
                            <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                          order.status === 'pending' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' :
                          order.status === 'paid' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                          order.status === 'processing' ? 'bg-purple-50 text-purple-600 border-purple-100' :
                          order.status === 'shipped' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' :
                          order.status === 'delivered' ? 'bg-green-50 text-green-600 border-green-100' :
                          order.status === 'rejected' ? 'bg-red-50 text-red-600 border-red-100' :
                          'bg-gray-50 text-gray-600 border-gray-100'
                        }`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            order.status === 'pending' ? 'bg-yellow-500' :
                            order.status === 'paid' ? 'bg-blue-500' :
                            order.status === 'processing' ? 'bg-purple-500' :
                            order.status === 'shipped' ? 'bg-indigo-500' :
                            order.status === 'delivered' ? 'bg-green-500' :
                            order.status === 'rejected' ? 'bg-red-500' :
                            'bg-gray-400'
                          }`} />
                          {order.status === 'delivered' ? 'Delivery Success' : order.status}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <p className="font-extrabold text-gray-900">${order.totalAmount?.toFixed(2)}</p>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">{order.paymentMethod === 'cod' ? 'Cash' : 'Online'}</p>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 hover:text-green-600">
                          <ChevronRight size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
