import { FiHome, FiTruck, FiPackage } from 'react-icons/fi';

const Services = () => {
  const services = [
    {
      icon: FiHome,
      title: "Door To Door",
      description: "Direct pickup and delivery service to your doorstep with complete safety and reliability.",
      image: "bg-gradient-to-br from-amber-400 to-orange-500",
      delay: "0"
    },
    {
      icon: FiHome,
      title: "Air Freight",
      description: "Fast and secure air transportation for urgent deliveries across the globe.",
      image: "bg-gradient-to-br from-blue-400 to-cyan-500",
      delay: "100"
    },
    {
      icon: FiTruck,
      title: "Rail Freight",
      description: "Cost-effective rail transport solution for bulk cargo and long-distance delivery.",
      image: "bg-gradient-to-br from-green-400 to-emerald-500",
      delay: "200"
    },
    {
      icon: FiPackage,
      title: "Surface Freight",
      description: "Reliable ground transportation for domestic and regional cargo movement.",
      image: "bg-gradient-to-br from-purple-400 to-indigo-500",
      delay: "300"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-500/10 to-orange-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-500/10 to-indigo-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-transparent bg-clip-text">Services</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Comprehensive logistics solutions tailored to meet your transportation needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group relative"
              style={{ animationDelay: `${service.delay}ms` }}
            >
              {/* Card */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-4 hover:bg-white/20">
                
                {/* Icon container */}
                <div className={`w-20 h-20 ${service.image} rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="text-3xl text-white" />
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  
                  {/* CTA */}
                  <button className="w-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500 hover:to-orange-600 text-white border border-amber-500/30 hover:border-transparent px-6 py-3 rounded-full font-semibold transition-all duration-300 backdrop-blur-sm">
                    Learn More
                  </button>
                </div>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Floating decoration */}
              <div className={`absolute -top-3 -right-3 w-6 h-6 ${service.image} rounded-full opacity-60 group-hover:animate-ping`}></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            View All Services
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
