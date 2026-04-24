import Image from 'next/image';

const Slide = ({ data }) => {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Background */}
      <Image src={data.bg} alt="background" fill className="object-cover animate-zoom" priority />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col md:flex-row items-center text-white">
        {/* Left */}
        <div className="flex-1 w-full h-full flex flex-col justify-center px-6 md:px-12 space-y-4">
          <button
            className="bg-green-600 px-4 py-2 rounded-md w-fit opacity-0 animate-fade-up"
            style={{ animationDelay: '0.2s' }}
          >
            New HOT Deal
          </button>

          <h1
            className="text-3xl md:text-5xl font-bold leading-tight opacity-0 animate-fade-up"
            style={{ animationDelay: '0.4s' }}
          >
            {data.title}
          </h1>

          <p className="max-w-md opacity-0 animate-fade-up" style={{ animationDelay: '0.6s' }}>
            {data.desc}
          </p>

          <button
            className="bg-green-600 px-4 py-2 rounded-md w-fit opacity-0 animate-fade-up"
            style={{ animationDelay: '0.8s' }}
          >
            Discover More
          </button>
        </div>

        {/* Right Image */}
        <div className="flex-1 w-full h-full relative hidden md:block">
          <Image
            src={data.sideImg}
            alt="product"
            fill
            className="object-contain p-10 opacity-0 animate-fade-right"
            style={{ animationDelay: '0.5s' }}
          />
        </div>
      </div>
    </div>
  );
};

export default Slide;
