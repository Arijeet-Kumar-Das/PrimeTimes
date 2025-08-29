import { FiMapPin, FiUsers, FiTruck } from 'react-icons/fi';

const NetworkInfo = () => {
  const networkStats = [
    {
      icon: FiMapPin,
      number: "19",
      label: "Office Locations",
      description: "Strategic offices across India"
    },
    {
      icon: FiMapPin,
      number: "28000",
      label: "Pin Codes Network",
      description: "Comprehensive coverage nationwide"
    },
    {
      icon: FiTruck,
      number: "All India",
      label: "VAS & Network Services",
      description: "Complete logistics solutions"
    },
    {
      icon: FiUsers,
      number: "500+",
      label: "Expert Team",
      description: "Dedicated professionals"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left - Map Illustration */}
          <div className="relative">
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
              {/* India Map Placeholder */}
              <div className="relative h-96 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="text-6xl">🗺️</div>
                  <div className="text-gray-600 font-semibold">Interactive India Map</div>
                  <div className="text-sm text-gray-500">Showing all office locations</div>
                  
                  {/* Sample location pins */}
                  <div className="grid grid-cols-3 gap-4 mt-6">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="flex items-center space-x-2 bg-white rounded-full px-3 py-2 shadow-md">
                        <FiMapPin className="text-red-500" size={16} />
                        <span className="text-xs text-gray-600">Location {i + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-4 shadow-xl">
              <div className="text-white text-center">
                <div className="font-bold text-lg">19</div>
                <div className="text-xs">Offices</div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-4 shadow-xl">
              <div className="text-white text-center">
                <div className="font-bold text-lg">28K</div>
                <div className="text-xs">Pin Codes</div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-800">
                Prime Time Express
              </h2>
              
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">Head Office: Guwahati</h3>
                  <p className="text-blue-100">Our main headquarters managing operations across North East India</p>
                </div>
                
                <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">Corporate Office: New Delhi</h3>
                  <p className="text-amber-100">Strategic corporate center for nationwide business operations</p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {networkStats.map((stat, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-3">
                      <stat.icon className="text-white text-xl" />
                    </div>
                    <div>
                      <div className="font-bold text-2xl text-gray-800">{stat.number}</div>
                      <div className="text-sm font-semibold text-gray-600">{stat.label}</div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-3">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NetworkInfo;
