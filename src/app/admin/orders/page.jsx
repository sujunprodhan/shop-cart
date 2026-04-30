'use client';

import React, { useEffect, useState } from 'react';
import { getAllOrders, updateOrderStatus } from '@/actions/server/orders';
import { Package, Truck, CheckCircle2, AlertCircle, ShoppingBag, ChevronRight, User, Mail, DollarSign } from 'lucide-react';
import Image from 'next/image';
import { toast } from 'react-hot-toast';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    const data = await getAllOrders();
    setOrders(data);
    setLoading(false);
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    const res = await updateOrderStatus(orderId, newStatus);
    if (res.success) {
      toast.success(res.message);
      fetchOrders();
    } else {
      toast.error(res.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-50 text-yellow-600 border-yellow-100';
      case 'paid': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'processing': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'shipped': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      case 'delivered': return 'bg-green-50 text-green-600 border-green-100';
      case 'rejected': return 'bg-red-50 text-red-600 border-red-100';
      default: return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
              Admin Order Management
              <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full border border-green-200 uppercase font-black">Admin Only</span>
            </h1>
            <p className="text-gray-500 mt-1">Review, approve, and track all customer orders.</p>
          </div>
          
          <button 
            onClick={fetchOrders}
            className="bg-white border border-gray-200 px-6 py-3 rounded-xl font-bold text-sm shadow-sm hover:bg-gray-50 transition-all flex items-center gap-2"
          >
            Refresh Data
          </button>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-12">
           <StatCard icon={<Package size={20}/>} label="Total Orders" value={orders.length} color="gray" />
           <StatCard icon={<AlertCircle size={20}/>} label="Pending" value={orders.filter(o => o.status === 'pending').length} color="yellow" />
           <StatCard icon={<Truck size={20}/>} label="In Transit" value={orders.filter(o => o.status === 'shipped').length} color="indigo" />
           <StatCard icon={<CheckCircle2 size={20}/>} label="Delivered" value={orders.filter(o => o.status === 'delivered').length} color="green" />
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 text-gray-400 text-xs font-bold uppercase tracking-widest border-b border-gray-100">
                  <th className="px-8 py-5">Order & Customer</th>
                  <th className="px-8 py-5">Items</th>
                  <th className="px-8 py-5">Payment</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-1">
                        <p className="font-bold text-gray-900 text-sm">#{order._id.slice(-6).toUpperCase()}</p>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400">
                          <User size={12} /> {order.userName}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400">
                          <Mail size={12} /> {order.userEmail}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex -space-x-3 overflow-hidden">
                        {order.items?.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="relative w-10 h-10 rounded-full border-2 border-white bg-gray-100 overflow-hidden shadow-sm">
                            <Image src={item.image} alt="product" fill className="object-cover" />
                          </div>
                        ))}
                        {order.items?.length > 3 && (
                          <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-500 shadow-sm z-10">
                            +{order.items.length - 3}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col">
                        <p className="font-extrabold text-gray-900 text-sm">${order.totalAmount?.toFixed(2)}</p>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{order.paymentMethod}</p>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${getStatusStyle(order.status)}`}>
                        {order.status === 'delivered' ? (
                          <span className="flex items-center gap-1">
                            <CheckCircle2 size={12} /> Delivery Success
                          </span>
                        ) : (
                          order.status
                        )}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {order.status === 'pending' && (
                          <>
                            <button 
                              onClick={() => handleStatusUpdate(order._id, 'processing')}
                              className="bg-green-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-green-700 transition-all shadow-md shadow-green-600/20"
                            >
                              Approve
                            </button>
                            <button 
                              onClick={() => handleStatusUpdate(order._id, 'rejected')}
                              className="bg-red-50 text-red-600 border border-red-100 px-4 py-2 rounded-lg text-xs font-bold hover:bg-red-100 transition-all"
                            >
                              Reject
                            </button>
                            <button 
                              onClick={() => handleStatusUpdate(order._id, 'delivered')}
                              className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-600/20"
                            >
                              Quick Deliver
                            </button>
                          </>
                        )}
                        {order.status === 'processing' && (
                          <button 
                            onClick={() => handleStatusUpdate(order._id, 'shipped')}
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-600/20"
                          >
                            Ship Order
                          </button>
                        )}
                        {(order.status === 'shipped' || order.status === 'paid') && (
                          <button 
                            onClick={() => handleStatusUpdate(order._id, 'delivered')}
                            className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-600/20"
                          >
                            <CheckCircle2 size={14} className="mr-1 inline" /> Complete Delivery
                          </button>
                        )}
                        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400">
                          <ChevronRight size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }) => {
  const colors = {
    gray: 'bg-gray-50 text-gray-600',
    yellow: 'bg-yellow-50 text-yellow-600',
    indigo: 'bg-indigo-50 text-indigo-600',
    green: 'bg-green-50 text-green-600',
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5">
      <div className={`p-3 rounded-2xl ${colors[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-400">{label}</p>
        <p className="text-2xl font-black text-gray-900">{value}</p>
      </div>
    </div>
  );
};

export default AdminOrdersPage;
