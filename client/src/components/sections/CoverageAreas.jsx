import { FiMapPin, FiTruck, FiClock, FiPackage } from 'react-icons/fi';

const CoverageAreas = () => {
  const regions = [
    {
      name: 'North India',
      states: ['Delhi', 'Punjab', 'Haryana', 'Uttar Pradesh', 'Uttarakhand'],
      pincodes: '8,500+',
      deliveryTime: '1-3 days',
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'East & North East',
      states: ['Assam', 'West Bengal', 'Odisha', 'Jharkhand', 'Bihar'],
      pincodes: '6,200+',
      deliveryTime: 'Next day',
      color: 'from-green-500 to-green-600'
    },
    {
      name: 'South India',
      states: ['Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Kerala', 'Telangana'],
      pincodes: '7,800+',
      deliveryTime: '2-4 days',
      color: 'from-purple-500 to-purple-600'
    },
    {
      name: 'West India',
      states: ['Maharashtra', 'Gujarat', 'Rajasthan', 'Goa', 'Madhya Pradesh'],
      pincodes: '5,500+',
      deliveryTime: '2-3 days',
      color: 'from-amber-500 to-amber-600'
    }
  ];

  const features = [
    {
      icon: FiMapPin,
      title: 'Pan India Coverage',
      description: '28,000+ PIN codes across all major cities and towns',
      stat: '28K+ PIN Codes'
    },
    {
      icon: FiTruck,
      title: 'Express Delivery',
      description: 'Next day delivery to major destinations in East & North East',
      stat: 'Next Day'
    },
    {
      icon: FiClock,
      title: '24/7 Operations',
      description: 'Round the clock pickup and delivery services',
      stat: '24x7x365'
    },
    {
      icon: FiPackage,
      title: 'All Shipment Types',
      description: 'Documents, parcels, e-commerce, and bulk shipments',
      stat: 'All Types'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50/30 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-amber-100/30 to-orange-100/30 rounded-full blur-3xl -translate-x-48 -translate-y-48"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-100/30 to-indigo-100/30 rounded-full blur-3xl translate-x-48 translate-y-48"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Coverage <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-transparent bg-clip-text">Areas</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive delivery network spanning across India with specialized services for different regions
          </p>
        </div>

        {/* Regions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {regions.map((region, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className={`w-12 h-12 bg-gradient-to-br ${region.color} rounded-xl flex items-center justify-center mb-4`}>
                <FiMapPin className="text-white text-xl" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-3">{region.name}</h3>
              
              <div className="space-y-2 mb-4">
                {region.states.slice(0, 3).map((state, i) => (
                  <div key={i} className="text-gray-600 text-sm">• {state}</div>
                ))}
                {region.states.length > 3 && (
                  <div className="text-gray-500 text-xs">+{region.states.length - 3} more</div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                <div>
                  <div className="text-2xl font-bold text-amber-500">{region.pincodes}</div>
                  <div className="text-gray-500 text-xs">PIN Codes</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-blue-600">{region.deliveryTime}</div>
                  <div className="text-gray-500 text-xs">Delivery</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 shadow-xl group-hover:scale-110 transition-transform duration-300 mb-4">
                <feature.icon className="text-4xl text-white mx-auto mb-4" />
                <div className="text-2xl font-bold text-amber-400">{feature.stat}</div>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 shadow-2xl text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Don't See Your Area?</h3>
          <p className="text-blue-100 text-lg mb-6 max-w-2xl mx-auto">
            We're constantly expanding our network. Contact us to check availability in your area or to discuss custom delivery solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
              Contact Us
            </button>
            <button className="border-2 border-white/30 hover:border-white/60 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:bg-white/10">
              Request Coverage
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoverageAreas;
