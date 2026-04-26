import React from 'react';
import Image from 'next/image';
import { Target, Heart, ShieldCheck, Zap, Users, CheckCircle2 } from 'lucide-react';
import Newsletter from './Newsletter';

const stats = [
  { label: 'Happy Customers', value: '50K+' },
  { label: 'Premium Products', value: '1,200+' },
  { label: 'Years of Excellence', value: '10+' },
  { label: 'Countries Served', value: '35+' },
];

const values = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-green-500" />,
    title: 'Quality First',
    description: 'Every product in our catalog undergoes rigorous quality testing before it reaches your doorstep.',
  },
  {
    icon: <Heart className="w-8 h-8 text-green-500" />,
    title: 'Customer Centric',
    description: 'We believe in building long-lasting relationships through exceptional 24/7 customer service.',
  },
  {
    icon: <Target className="w-8 h-8 text-green-500" />,
    title: 'Sustainable Practices',
    description: 'Committed to reducing our carbon footprint through eco-friendly packaging and ethical sourcing.',
  },
  {
    icon: <Zap className="w-8 h-8 text-green-500" />,
    title: 'Lightning Fast',
    description: 'Optimized logistics networks ensuring your orders arrive quicker than you expect.',
  },
];

const team = [
  {
    name: 'Sarah Jenkins',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop',
  },
  {
    name: 'Michael Chen',
    role: 'Head of Operations',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop',
  },
  {
    name: 'Emma Rodriguez',
    role: 'Lead Designer',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=600&auto=format&fit=crop',
  },
  {
    name: 'David Kim',
    role: 'Customer Success',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
  },
];

const AboutPage = () => {
  return (
    <div className="w-full pb-0 pt-0">
      {/* Hero Section */}
      <div className="relative py-24 md:py-32 lg:py-40 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000&auto=format&fit=crop"
            alt="About Us Hero"
            fill
            className="object-cover"
            priority
          />
          {/* Dark Overlay for text readability */}
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative w-11/12 md:max-w-7xl mx-auto text-center z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight">
            Redefining <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">Online Shopping</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            We are more than just an eCommerce platform. We are a community of passionate individuals dedicated to bringing you the best products with an unforgettable experience.
          </p>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="w-11/12 md:max-w-7xl mx-auto py-20 lg:py-32">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-green-100 to-green-50 rounded-[2rem] transform rotate-2 group-hover:rotate-1 transition-transform duration-500 -z-10"></div>
            <div className="relative h-[400px] md:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop" 
                alt="Our Office"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
          
          <div className="lg:w-1/2 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-100 text-green-700 font-semibold text-sm">
              <Target className="w-4 h-4" /> Our Mission
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Delivering happiness, <br/> one box at a time.
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Founded in 2014, ShopCart began with a simple idea: shopping for premium quality products shouldn't be a hassle. We set out to build a platform that combines curated selections, seamless technology, and human-centric customer service.
            </p>
            <ul className="space-y-4">
              {['Curated premium products', 'Ethical and transparent sourcing', 'Unmatched customer satisfaction'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-green-600 py-16 md:py-20">
        <div className="w-11/12 md:max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <div className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-2">
                  {stat.value}
                </div>
                <div className="text-green-100 font-medium text-sm md:text-base uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="bg-gray-50 py-20 lg:py-32">
        <div className="w-11/12 md:max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Core Values</h2>
            <p className="text-gray-600 text-lg">
              These principles guide everything we do, from selecting our products to interacting with our customers.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 group">
                <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="w-11/12 md:max-w-7xl mx-auto py-20 lg:py-32">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-100 text-green-700 font-semibold text-sm mb-6">
            <Users className="w-4 h-4" /> The Team
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Meet the Minds Behind ShopCart</h2>
          <p className="text-gray-600 text-lg">
            A diverse group of thinkers, builders, and designers dedicated to creating the best shopping experience possible.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="group text-center">
              <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden shadow-lg border-4 border-white">
                <Image 
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
              <p className="text-green-600 font-medium">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action - Newsletter */}
      <div className="mb-20">
        <Newsletter />
      </div>
    </div>
  );
};

export default AboutPage;