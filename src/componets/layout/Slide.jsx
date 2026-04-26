import Image from 'next/image';

const Slide = ({ data }) => {
  return (
    <div className="relative w-full h-full overflow-hidden group">
      {/* Background */}
      <Image 
        src={data.bg} 
        alt="background" 
        fill 
        className="object-cover transition-transform duration-10000 group-hover:scale-110" 
        priority 
      />

      {/* Premium Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col md:flex-row items-center text-white max-w-7xl mx-auto">
        {/* Left Content */}
        <div className="flex-1 w-full h-full flex flex-col justify-center px-8 md:px-16 space-y-6 md:space-y-8 z-10">
          <div 
            className="opacity-0 animate-fade-up"
            style={{ animationDelay: '0.2s' }}
          >
            <span className="inline-block bg-green-500/20 text-green-400 border border-green-500/30 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold tracking-widest uppercase backdrop-blur-sm">
              Exclusive Offer
            </span>
          </div>

          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight opacity-0 animate-fade-up text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400"
            style={{ animationDelay: '0.4s' }}
          >
            {data.title}
          </h1>

          <p 
            className="max-w-xl text-gray-300 text-base md:text-lg lg:text-xl font-light leading-relaxed opacity-0 animate-fade-up" 
            style={{ animationDelay: '0.6s' }}
          >
            {data.desc}
          </p>

          <div 
            className="opacity-0 animate-fade-up pt-4"
            style={{ animationDelay: '0.8s' }}
          >
            <button className="bg-white text-slate-900 px-8 py-3.5 rounded-full font-bold text-sm md:text-base hover:bg-green-500 hover:text-white hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all duration-300 transform hover:-translate-y-1">
              Shop Now
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 w-full h-full relative hidden md:flex items-center justify-center p-12 lg:p-20">
          <div className="relative w-full h-full max-h-[500px]">
            <Image
              src={data.sideImg}
              alt="product"
              fill
              className="object-contain opacity-0 animate-fade-right drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              style={{ animationDelay: '0.5s' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slide;
