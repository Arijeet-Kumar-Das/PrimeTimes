import { Link } from 'react-router-dom';
import { FiTruck, FiPackage, FiSmartphone, FiMapPin, FiClock } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="hero" className="relative overflow-hidden pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Track Your{' '}
                <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                  Shipments
                </span>{' '}
                Anytime, Anywhere.
              </h1>
              
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-xl">
                Operators involved in transportation include all trains, road vehicles, boats, 
                airplanes companies, couriers, freight forwarders, and multi-modal transport operators.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/tracking"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Track Now
              </Link>
              
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/20 hover:border-white/40 text-white font-semibold rounded-full transition-all duration-300 hover:bg-white/10"
              >
                Learn More
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-amber-400">50K+</div>
                <div className="text-sm text-gray-400">Deliveries</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-amber-400">99%</div>
                <div className="text-sm text-gray-400">On-Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-amber-400">24/7</div>
                <div className="text-sm text-gray-400">Support</div>
              </div>
            </div>
          </div>

          {/* Right Content - 3D Illustration */}
          <div className="relative">
            <div className="relative z-10">
              {/* Main illustration container */}
              <div className="relative w-full h-96 md:h-[500px]">
                
                {/* Mobile tracking interface */}
                <div className="absolute top-8 right-4 md:right-8 z-20">
                  <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-2xl">
                    <div className="w-48 space-y-4">
                      <div className="flex items-center space-x-3">
                        <FiSmartphone className="text-amber-400" />
                        <span className="text-white text-sm font-medium">Live Tracking</span>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                          <span className="text-gray-300 text-sm">Package Picked Up</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse"></div>
                          <span className="text-gray-300 text-sm">In Transit</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                          <span className="text-gray-400 text-sm">Out for Delivery</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Delivery truck */}
                <div className="absolute bottom-12 left-8 z-10">
                  <div className="bg-white rounded-2xl p-6 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                    <FiTruck className="text-4xl text-blue-600 mb-2" />
                    <div className="text-gray-800 font-semibold text-sm">DELIVERY</div>
                    <div className="text-gray-500 text-xs">Express Service</div>
                  </div>
                </div>

                {/* Packages */}
                <div className="absolute bottom-8 left-32">
                  <div className="flex space-x-2">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded transform rotate-12 shadow-lg"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Location pin */}
                <div className="absolute top-20 left-12">
                  <div className="bg-red-500 w-12 h-12 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                    <FiMapPin className="text-white text-xl" />
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute top-32 right-16 opacity-60">
                  <FiPackage className="text-4xl text-amber-400 animate-pulse" />
                </div>

                <div className="absolute bottom-32 right-12 opacity-60">
                  <FiClock className="text-3xl text-blue-400 animate-spin" style={{ animationDuration: '8s' }} />
                </div>
              </div>
            </div>

            {/* Background gradient orbs */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-amber-500/20 to-orange-600/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
