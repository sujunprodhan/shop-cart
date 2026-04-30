'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { getUserOrders } from '@/actions/server/orders';
import { User, Mail, Shield, Calendar, ShoppingBag, DollarSign, ArrowRight, Wallet, History, CreditCard } from 'lucide-react';
import Image from 'next/image';

const ProfilePage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchData();
    }
  }, [status, router]);

  const fetchData = async () => {
    setLoading(true);
    const data = await getUserOrders(session.user.email);
    setOrders(data);
    setLoading(false);
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const totalSpent = orders.reduce((acc, order) => acc + (order.totalAmount || 0), 0);
  const totalItems = orders.reduce((acc, order) => acc + (order.items?.length || 0), 0);
  const successfulOrders = orders.filter(o => o.status === 'delivered').length;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden mb-8">
          <div className="h-32 bg-gradient-to-r from-green-400 to-emerald-600" />
          <div className="px-8 pb-8">
            <div className="relative -mt-16 flex flex-col sm:flex-row items-end gap-6 mb-6">
              <div className="relative w-32 h-32 rounded-3xl border-4 border-white flex items-center justify-center bg-gray-100 shadow-lg">
                <User size={64} className="text-green-600" />
              </div>
              <div className="flex-1 pb-2">
                <h1 className="text-3xl font-black text-gray-900">{session.user?.name}</h1>
                <p className="text-gray-500 flex items-center gap-2 mt-1">
                  <Mail size={16} /> {session.user?.email}
                </p>
              </div>
              <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-bold transition-all active:scale-95 shadow-lg shadow-green-500/20">
                Edit Profile
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-gray-50">
              <ProfileStat icon={<DollarSign size={20} />} label="Total Spent" value={`$${totalSpent.toFixed(2)}`} color="green" />
              <ProfileStat icon={<ShoppingBag size={20} />} label="Items Purchased" value={totalItems} color="blue" />
              <ProfileStat icon={<History size={20} />} label="Total Orders" value={orders.length} color="purple" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Account Details */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="text-lg font-black text-gray-900 mb-6 flex items-center gap-2">
                <Shield size={20} className="text-green-500" /> Account Security
              </h2>
              <div className="space-y-4">
                <InfoItem label="Account Type" value="Standard Customer" />
                <InfoItem label="Status" value="Verified" />
                <InfoItem label="Member Since" value="April 2026" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="text-lg font-black text-gray-900 mb-6 flex items-center gap-2">
                <Wallet size={20} className="text-green-500" /> Wallet Balance
              </h2>
              <div className="p-4 bg-green-50 rounded-2xl border border-green-100">
                <p className="text-xs text-green-600 font-bold uppercase tracking-widest mb-1">Available Credit</p>
                <p className="text-2xl font-black text-green-700">$0.00</p>
              </div>
            </div>
          </div>

          {/* Transaction History */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-50 flex items-center justify-between">
                <h2 className="text-lg font-black text-gray-900 flex items-center gap-2">
                  <CreditCard size={20} className="text-green-500" /> Recent Transactions
                </h2>
                <button className="text-green-600 font-bold text-xs hover:underline">View All</button>
              </div>
              
              <div className="divide-y divide-gray-50">
                {orders.length > 0 ? (
                  orders.slice(0, 5).map((order) => (
                    <div key={order._id} className="p-6 hover:bg-gray-50/50 transition-colors flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-green-100 group-hover:text-green-600 transition-all">
                          <ShoppingBag size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-sm">Order #{order._id.slice(-6).toUpperCase()}</p>
                          <p className="text-xs text-gray-400 font-medium">{new Date(order.createdAt).toLocaleDateString()} • {order.paymentMethod === 'cod' ? 'Cash' : 'Online'}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-gray-900">${order.totalAmount?.toFixed(2)}</p>
                        <span className={`text-[9px] font-black uppercase tracking-widest ${
                          order.status === 'delivered' ? 'text-green-500' : 'text-yellow-500'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-12 text-center">
                    <History size={48} className="mx-auto text-gray-200 mb-4" />
                    <p className="text-gray-400 font-medium">No transactions found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfileStat = ({ icon, label, value, color }) => {
  const colors = {
    green: 'bg-green-50 text-green-600',
    blue: 'bg-blue-50 text-blue-600',
    purple: 'bg-purple-50 text-purple-600',
  };

  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl border border-gray-50">
      <div className={`p-3 rounded-xl ${colors[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{label}</p>
        <p className="text-xl font-black text-gray-900">{value}</p>
      </div>
    </div>
  );
};

const InfoItem = ({ label, value }) => (
  <div className="flex items-center justify-between py-2">
    <span className="text-sm text-gray-400 font-medium">{label}</span>
    <span className="text-sm text-gray-900 font-bold">{value}</span>
  </div>
);

export default ProfilePage;
