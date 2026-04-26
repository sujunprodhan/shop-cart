import React from 'react';
import Image from 'next/image';
import { MapPin, Phone, Mail, Clock, Send, ChevronDown } from 'lucide-react';
import Newsletter from './Newsletter';

const contactInfo = [
  {
    icon: <MapPin className="w-8 h-8 text-green-500" />,
    title: 'Visit Us',
    details: '123 Commerce Way, Tech City, NY 10012, United States',
  },
  {
    icon: <Phone className="w-8 h-8 text-green-500" />,
    title: 'Call Us',
    details: '+1 (800) 123-4567\nMon-Fri from 8am to 6pm.',
  },
  {
    icon: <Mail className="w-8 h-8 text-green-500" />,
    title: 'Email Us',
    details: 'support@shopcart.com\nWe usually reply within 24 hours.',
  },
  {
    icon: <Clock className="w-8 h-8 text-green-500" />,
    title: 'Store Hours',
    details: 'Monday - Friday: 9am - 8pm\nWeekend: 10am - 6pm',
  },
];

const faqs = [
  {
    question: "How do I track my order?",
    answer: "Once your order ships, you will receive an email with a tracking link. You can also view your tracking information by logging into your ShopCart account."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day money-back guarantee. If you are not completely satisfied with your purchase, you can return it within 30 days for a full refund."
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship to over 35 countries worldwide. International shipping costs and delivery times vary depending on the destination."
  },
  {
    question: "How can I change or cancel my order?",
    answer: "You can change or cancel your order within 1 hour of placing it. Please contact our support team immediately if you need assistance."
  }
];

const ContactPage = () => {
  return (
    <div className="w-full pb-0 pt-0">
      {/* Hero Section */}
      <div className="relative py-24 md:py-32 lg:py-40 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=2000&auto=format&fit=crop"
            alt="Contact Us Hero"
            fill
            className="object-cover"
            priority
          />
          {/* Dark Overlay for text readability */}
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative w-11/12 md:max-w-7xl mx-auto text-center z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">Touch</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Have a question, feedback, or need assistance? Our friendly team is always here to help you out.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="w-11/12 md:max-w-7xl mx-auto py-16 lg:py-24 bg-gray-50">
        
        {/* Contact Info Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20 -mt-24 lg:-mt-32 relative z-20">
          {contactInfo.map((info, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 hover:-translate-y-2 transition-transform duration-300 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-6">
                {info.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{info.title}</h3>
              <p className="text-gray-600 whitespace-pre-line leading-relaxed text-sm">
                {info.details}
              </p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Send a Message</h2>
              <p className="text-gray-600">Fill out the form below and we'll get back to you as soon as possible.</p>
            </div>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium text-gray-700">First Name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors bg-gray-50 focus:bg-white"
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors bg-gray-50 focus:bg-white"
                    placeholder="Doe"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors bg-gray-50 focus:bg-white"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-gray-700">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors bg-gray-50 focus:bg-white"
                  placeholder="How can we help?"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                <textarea 
                  id="message" 
                  rows="5"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors bg-gray-50 focus:bg-white resize-none"
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              <button 
                type="button" 
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold text-lg py-4 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-green-600/20"
              >
                Send Message
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

          {/* FAQ Section */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Frequently Asked Questions</h2>
              <p className="text-gray-600">Can't find the answer you're looking for? Reach out to our customer support team.</p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-green-500 hover:shadow-md transition-all cursor-pointer group">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-600 transition-colors">{faq.question}</h3>
                    <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-green-500 transition-colors" />
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Interactive Map */}
      <div className="w-full h-96 mb-20 relative filter grayscale hover:grayscale-0 transition-all duration-700">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1714421151600!5m2!1sen!2s"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Maps Location"
          className="absolute inset-0"
        ></iframe>
      </div>

      {/* Call to Action - Newsletter */}
      <div className="mb-20">
        <Newsletter />
      </div>
    </div>
  );
};

export default ContactPage;