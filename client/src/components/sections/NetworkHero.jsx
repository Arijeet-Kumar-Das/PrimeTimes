import { FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const NetworkHero = () => {
  return (
    <section className="relative h-96 bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-800 overflow-hidden">
      {/* Background airplane image overlay */}
      <div className="absolute inset-0 bg-black/30"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400"%3E%3Cpath d="M600 50L500 200L600 350L700 200Z" fill="white" opacity="0.1"/%3E%3C/svg%3E")'
        }}
      ></div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <div className="text-center space-y-6">
          
          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-white/80 text-sm">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <FiChevronRight size={16} />
            <span className="text-amber-400">Network</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-white">
            NETWORK
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Connecting India with our extensive logistics network spanning across multiple states and cities
          </p>

          {/* Airplane illustration */}
          <div className="flex justify-center mt-8">
            <div className="relative">
              <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                <div className="text-4xl text-white">✈️</div>
              </div>
              {/* Pulse effect */}
              <div className="absolute inset-0 bg-white/20 rounded-full animate-ping"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </section>
  );
};

export default NetworkHero;
