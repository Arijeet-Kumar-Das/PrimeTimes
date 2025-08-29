import { FiCalendar, FiTruck, FiMapPin, FiSettings, FiLayers, FiCpu } from 'react-icons/fi';

const CoreFeatures = () => {
  const features = [
    {
      icon: FiCalendar,
      title: "33 Years of Experience",
      description: "33 years of experience in domestic transportation",
      position: "left-top"
    },
    {
      icon: FiTruck,
      title: "Next Day Delivery",
      description: "The only player to commit next day delivery East & North East India major destinations",
      position: "left-bottom"
    },
    {
      icon: FiMapPin,
      title: "Wide Coverage",
      description: "Serving 28000+ pin codes in India for express, Airfreight & Rail movements",
      position: "left-center"
    },
    {
      icon: FiSettings,
      title: "E-Commerce Solutions",
      description: "Special Solutions for E-Commerce Supply Chain Management",
      position: "right-top"
    },
    {
      icon: FiLayers,
      title: "Complex Requirements",
      description: "4 PL Division to cater to highly complex - low-cost high-performance requirements",
      position: "right-center"
    },
    {
      icon: FiCpu,
      title: "Robust IT Systems",
      description: "Robust IT Systems to automate information flow and process",
      position: "right-bottom"
    }
  ];

  return (
    <section id="core-features" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-100/20 to-orange-100/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-100/20 to-indigo-100/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Core <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-transparent bg-clip-text">Features</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover what makes Prime Time Express the leading choice for logistics and courier services
          </p>
        </div>

        {/* Features Layout */}
        <div className="relative">
          {/* Desktop Layout */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-3 gap-8 items-center">
              
              {/* Left Column Features */}
              <div className="space-y-8">
                {features.slice(0, 3).map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="text-2xl text-white" />
                    </div>
                    <div className="flex-1 text-right">
                      <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Center - Main Illustration */}
              <div className="flex items-center justify-center">
                <div className="relative">
                  {/* Main Circle */}
                  <div className="w-80 h-80 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center shadow-2xl">
                    <div className="relative">
                      {/* Truck and packages illustration */}
                      <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                        
                        {/* Packages */}
                        <div className="flex justify-center space-x-2 mb-6">
                          {[...Array(4)].map((_, i) => (
                            <div
                              key={i}
                              className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg shadow-lg transform rotate-12"
                              style={{ 
                                animationDelay: `${i * 0.2}s`,
                                transform: `rotate(${(i + 1) * 15}deg) translateY(${i % 2 === 0 ? '2px' : '-2px'})`
                              }}
                            />
                          ))}
                        </div>

                        {/* Mobile with tracking */}
                        <div className="bg-gray-800 rounded-2xl p-4 mb-4 relative">
                          <div className="bg-white rounded-xl p-3">
                            <div className="flex items-center space-x-2 mb-3">
                              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                              <div className="flex-1 h-1 bg-gray-200 rounded"></div>
                            </div>
                            <div className="text-xs text-gray-600 text-center">Live Tracking</div>
                          </div>
                        </div>

                        {/* Truck */}
                        <div className="bg-white rounded-2xl p-4 shadow-lg">
                          <FiTruck className="text-3xl text-blue-600 mx-auto" />
                          <div className="text-center mt-2">
                            <div className="text-xs font-bold text-gray-800">EXPRESS</div>
                            <div className="text-xs text-gray-500">DELIVERY</div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Floating elements around circle */}
                      <div className="absolute -top-4 -left-4 bg-amber-400 rounded-full w-8 h-8 flex items-center justify-center animate-bounce">
                        <span className="text-white font-bold text-xs">24/7</span>
                      </div>
                      
                      <div className="absolute -bottom-4 -right-4 bg-green-500 rounded-full w-10 h-10 flex items-center justify-center">
                        <span className="text-white font-bold text-xs">✓</span>
                      </div>
                    </div>
                  </div>

                  {/* Orbiting elements */}
                  <div className="absolute inset-0 animate-spin" style={{ animationDuration: '20s' }}>
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-amber-400 rounded-full opacity-60"></div>
                    <div className="absolute top-1/2 -right-6 transform -translate-y-1/2 w-3 h-3 bg-blue-400 rounded-full opacity-60"></div>
                    <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-green-400 rounded-full opacity-60"></div>
                    <div className="absolute top-1/2 -left-6 transform -translate-y-1/2 w-3 h-3 bg-purple-400 rounded-full opacity-60"></div>
                  </div>
                </div>
              </div>

              {/* Right Column Features */}
              <div className="space-y-8">
                {features.slice(3, 6).map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="text-2xl text-white" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="lg:hidden">
            {/* Center illustration for mobile */}
            <div className="flex items-center justify-center mb-12">
              <div className="w-64 h-64 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center shadow-2xl">
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20">
                  <div className="text-center">
                    <FiTruck className="text-4xl text-white mb-4 mx-auto" />
                    <div className="text-white font-bold">Express Delivery</div>
                    <div className="text-blue-100 text-sm">28000+ Pin Codes</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Features Grid for mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex items-start space-x-4">
                    <div className={`bg-gradient-to-br ${index % 2 === 0 ? 'from-blue-500 to-indigo-600' : 'from-amber-500 to-orange-600'} rounded-xl p-3 shadow-lg`}>
                      <feature.icon className="text-xl text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-amber-400 mb-2">33+</div>
              <div className="text-blue-100 text-sm">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-amber-400 mb-2">28K+</div>
              <div className="text-blue-100 text-sm">Pin Codes Covered</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-amber-400 mb-2">24/7</div>
              <div className="text-blue-100 text-sm">Support Available</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-amber-400 mb-2">100%</div>
              <div className="text-blue-100 text-sm">Reliable Service</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreFeatures;
