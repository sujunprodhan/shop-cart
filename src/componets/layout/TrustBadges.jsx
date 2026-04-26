import React from 'react';
import { Truck, HeadphonesIcon, ShieldCheck, CreditCard } from 'lucide-react';

const TrustBadges = () => {
  const badges = [
    {
      id: 1,
      title: 'Free Shipping',
      desc: 'On orders over $50',
      icon: <Truck className="w-8 h-8 text-green-600" />,
      bg: 'bg-green-50',
    },
    {
      id: 2,
      title: '24/7 Support',
      desc: 'Dedicated support anytime',
      icon: <HeadphonesIcon className="w-8 h-8 text-blue-600" />,
      bg: 'bg-blue-50',
    },
    {
      id: 3,
      title: 'Money Back',
      desc: '30 days guarantee',
      icon: <ShieldCheck className="w-8 h-8 text-purple-600" />,
      bg: 'bg-purple-50',
    },
    {
      id: 4,
      title: 'Secure Payment',
      desc: '100% secure checkout',
      icon: <CreditCard className="w-8 h-8 text-orange-600" />,
      bg: 'bg-orange-50',
    },
  ];

  return (
    <div className="w-full py-12 bg-white border-b border-gray-100">
      <div className="w-11/12 md:max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className="flex items-center gap-4 p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 group"
            >
              <div className={`p-4 rounded-full ${badge.bg} transition-transform duration-300 group-hover:scale-110`}>
                {badge.icon}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-1">{badge.title}</h3>
                <p className="text-gray-500 text-sm">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBadges;
