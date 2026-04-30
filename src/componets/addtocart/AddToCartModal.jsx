'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/provider/CartProvider';
import { toast } from 'react-hot-toast';

const AddToCartModal = ({ product }) => {
  const { status } = useSession();
  const router = useRouter();
  const { addToCart } = useCart();
  const [open, setOpen] = useState(false);
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const price = product.price || 0;
  const total = price * qty;

  const increase = () => setQty((prev) => prev + 1);
  const decrease = () => setQty((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <>
      {/* Add to Cart Button */}
      <button
        onClick={() => {
          if (status === 'unauthenticated') {
            router.push('/login');
          } else {
            setOpen(true);
          }
        }}
        className="flex-1 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all active:scale-95"
      >
        🛒 Add to Cart
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-[92%] max-w-md rounded-2xl p-6 relative shadow-2xl">
            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 right-3 mb-5 bg-gray-200 px-2 py-1 rounded-md text-red-500 hover:text-black"
            >
              <X className=''/>
            </button>

            <div className="w-full h-80 relative mb-4 rounded-xl overflow-hidden mt-5 bg-gray-100">
              {product.image ? (
                <Image
                  src={product.image}
                  alt='product image'
                  fill
                  className="object-cover"
                />
              ) : (
                <p className="text-center text-gray-400">No Image</p>
              )}
            </div>

            {/* TITLE */}
            <h2 className="text-lg font-bold mb-2 text-gray-800">{product.title}</h2>

            {/* PRICE */}
            <p className="text-green-600 font-bold mb-4">${price.toFixed(2)}</p>

            {/* QTY */}
            <div className="flex items-center justify-center gap-6 mb-5">
              <button onClick={decrease} className="px-4 py-2 bg-gray-200 rounded-lg text-xl">
                -
              </button>

              <span className="text-xl font-bold">{qty}</span>

              <button onClick={increase} className="px-4 py-2 bg-gray-200 rounded-lg text-xl">
                +
              </button>
            </div>

            {/* TOTAL PRICE */}
            <div className="text-center text-xl font-bold mb-6">
              Total: <span className="text-green-600">${total.toFixed(2)}</span>
            </div>

            {/* CONFIRM */}
            <button
              onClick={() => {
                addToCart(product, qty);
                toast.success(`${qty} item(s) added to cart`);
                setOpen(false);
              }}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-bold transition-all active:scale-95 shadow-lg shadow-green-500/20"
            >
              Confirm Order
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AddToCartModal;
