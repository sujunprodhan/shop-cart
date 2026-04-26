import React from 'react';
import { Mail } from 'lucide-react';

const Newsletter = () => {
  return (
    <div className="w-full bg-green-50/50 py-20 border-t border-gray-100 mt-20">
      <div className="w-11/12 md:max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center justify-center p-4 bg-green-100 rounded-full mb-6 text-green-600">
          <Mail className="w-8 h-8" />
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Subscribe to our Newsletter
        </h2>
        <p className="text-gray-500 text-lg mb-10 max-w-2xl mx-auto">
          Get the latest updates on new products and upcoming sales directly to your inbox. Unsubscribe at any time.
        </p>
        
        <form className="flex flex-col sm:flex-row max-w-xl mx-auto gap-3">
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="flex-1 px-6 py-4 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900 shadow-sm"
            required
          />
          <button 
            type="submit" 
            className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-full transition-colors duration-300 shadow-md hover:shadow-lg whitespace-nowrap"
          >
            Subscribe Now
          </button>
        </form>
        <p className="text-xs text-gray-400 mt-4">
          By subscribing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default Newsletter;
