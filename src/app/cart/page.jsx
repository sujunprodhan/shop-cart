'use client';

import React, { useEffect } from 'react';
import { useCart } from '@/provider/CartProvider';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { postOrder } from '@/actions/server/orders';
import { toast } from 'react-hot-toast';
import { useState } from 'react';
import { Trash2, ArrowRight, ShoppingBag, ChevronLeft, ChevronRight, CreditCard, Banknote, ShieldCheck } from 'lucide-react';

const CartPage = () => {
  const { cartItems, removeFromCart, addToCart, clearCart } = useCart();
  const { data: session, status } = useSession();
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState('cod');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    if (!session) {
      toast.error('Please login to checkout');
      router.push('/login');
      return;
    }

    const orderData = {
      userEmail: session.user.email,
      userName: session.user.name,
      items: cartItems,
      totalAmount: total,
      paymentMethod: paymentMethod,
    };

    // Simulated Stripe/Online Payment logic
    if (paymentMethod === 'online') {
      const isPaid = confirm('Proceed to secure Stripe checkout? (Simulation)');
      if (!isPaid) return;
      orderData.status = 'paid';
    }

    const res = await postOrder(orderData);
    if (res.success) {
      toast.success(paymentMethod === 'online' ? 'Payment successful and order placed!' : 'Order placed successfully!');
      clearCart();
      router.push('/dashboard');
    } else {
      toast.error(res.message);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
        <div className="bg-gray-100 p-8 rounded-full mb-6">
          <ShoppingBag size={64} className="text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <button
          onClick={() => router.push('/products')}
          className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-600/20"
        >
          Go Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
          Your Cart 
          <span className="text-sm font-medium text-gray-400 bg-white px-3 py-1 rounded-full border border-gray-100 shadow-sm">
            {cartItems.length} items
          </span>
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Items List */}
          <div className="flex-1 space-y-4">
            {cartItems.map((item) => (
              <div key={item._id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 group">
                <div className="w-24 h-24 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 p-2 border border-gray-100">
                  {item.image ? (
                    <Image 
                      src={item.image} 
                      alt={item.title} 
                      width={96} 
                      height={96} 
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <ShoppingBag size={24} />
                    </div>
                  )}
                </div>
                
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{item.title}</h3>
                  <p className="text-green-600 font-bold text-sm">${item.price.toFixed(2)}</p>
                  
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button 
                        onClick={() => item.quantity > 1 && addToCart(item, -1)}
                        className="p-1 px-2 hover:bg-gray-50 transition-colors"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <span className="px-3 text-sm font-bold min-w-[2.5rem] text-center">{item.quantity}</span>
                      <button 
                        onClick={() => addToCart(item, 1)}
                        className="p-1 px-2 hover:bg-gray-50 transition-colors"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="text-right flex flex-col items-end gap-4">
                  <button 
                    onClick={() => removeFromCart(item._id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={20} />
                  </button>
                  <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary & Payment */}
          <div className="lg:w-80 h-fit space-y-6">
            {/* Payment Options */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Method</h2>
              <div className="space-y-3">
                <button 
                  onClick={() => setPaymentMethod('cod')}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                    paymentMethod === 'cod' 
                    ? 'border-green-500 bg-green-50/50' 
                    : 'border-gray-50 hover:border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${paymentMethod === 'cod' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                      <Banknote size={20} />
                    </div>
                    <span className={`font-bold text-sm ${paymentMethod === 'cod' ? 'text-green-700' : 'text-gray-600'}`}>Cash on Delivery</span>
                  </div>
                  {paymentMethod === 'cod' && <div className="w-2 h-2 rounded-full bg-green-500" />}
                </button>

                <button 
                  onClick={() => setPaymentMethod('online')}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                    paymentMethod === 'online' 
                    ? 'border-green-500 bg-green-50/50' 
                    : 'border-gray-50 hover:border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${paymentMethod === 'online' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                      <CreditCard size={20} />
                    </div>
                    <span className={`font-bold text-sm ${paymentMethod === 'online' ? 'text-green-700' : 'text-gray-600'}`}>Online Payment</span>
                  </div>
                  {paymentMethod === 'online' && <div className="w-2 h-2 rounded-full bg-green-500" />}
                </button>
              </div>

              {paymentMethod === 'online' && (
                <div className="mt-4 bg-blue-50/50 p-4 rounded-2xl border border-blue-100 animate-in fade-in slide-in-from-top-2 duration-300">
                  <p className="text-xs font-bold text-blue-700 mb-2 flex items-center gap-1.5">
                     <ShieldCheck size={14} /> Secure Payment
                  </p>
                  <ul className="text-[10px] text-blue-600 space-y-1.5 font-medium">
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-blue-400" />
                      Accepting Visa, Mastercard, Amex
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-blue-400" />
                      SSL Encrypted secure transaction
                    </li>
                    <li className="flex items-center gap-2 text-[9px] mt-2 opacity-70 italic">
                      * Payment integration in progress
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="h-px bg-gray-100" />
                <div className="flex justify-between text-gray-900 font-extrabold text-lg pt-2">
                  <span>Total</span>
                  <span className="text-green-600 tracking-tight">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-green-700 transition-all shadow-lg shadow-green-600/20 active:scale-[0.98] group"
              >
                Checkout Now
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <p className="text-[10px] text-gray-400 text-center mt-4 uppercase tracking-widest font-bold">
                Secure SSL Encryption
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
