import { FiMapPin, FiTruck, FiPackage, FiHome, FiSettings, FiCpu } from 'react-icons/fi';

const NetworkCapabilities = () => {
  const capabilities = [
    {
      icon: FiMapPin,
      title: "Network of 28000 Pin Codes",
      description: "Air, Surface & Rail 820 PinCodes served in East",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: FiMapPin,
      title: "East India Coverage",
      description: "820 PinCodes served in East capability of serving ANY Pin Code in India",
      gradient: "from-green-500 to-green-600"
    },
    {
      icon: FiTruck,
      title: "Next Day Delivery",
      description: "Next Day Delivery commitment Ex Metro to East & North East major destinations",
      gradient: "from-amber-500 to-amber-600"
    },
    {
      icon: FiPackage,
      title: "Special Services COD",
      description: "Special Services COD reverse pickups and 24x7x365 deliveries",
      gradient: "from-purple-500 to-purple-600"
    },
    {
      icon: FiHome,
      title: "Door to Door Services",
      description: "Door to Door Next Flight Out(DTD - NFO) Services",
      gradient: "from-indigo-500 to-indigo-600"
    },
    {
      icon: FiCpu,
      title: "IT Support & Tracking",
      description: "IT Support for MIS & tracking Better Visibility and Control",
      gradient: "from-red-500 to-red-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-transparent bg-clip-text">Capabilities</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive logistics capabilities designed to meet all your transportation needs
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((capability, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 hover:border-amber-200 transition-all duration-300 hover:-translate-y-4"
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-br ${capability.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <capability.icon className="text-2xl text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors">
                {capability.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {capability.description}
              </p>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Connect with Our Network?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Experience our extensive network coverage and reliable delivery services across India
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
                Get Quote
              </button>
              <button className="border-2 border-white/30 hover:border-white/60 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:bg-white/10">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NetworkCapabilities;
