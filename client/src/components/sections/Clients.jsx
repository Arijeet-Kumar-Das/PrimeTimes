const Clients = () => {
    const clients = [
      { name: "Karbonn", logo: "text-blue-600" },
      { name: "itel", logo: "text-red-600" },
      { name: "LAVA", logo: "text-pink-600" },
      { name: "Panasonic", logo: "text-blue-700" },
      { name: "MI XIAOMI", logo: "text-orange-500" },
      { name: "ASUS", logo: "text-blue-800" },
      { name: "FLEXTRONICS", logo: "text-gray-600" },
      { name: "B L Lifesciences", logo: "text-green-600" },
      { name: "acer", logo: "text-green-500" },
      { name: "micromax", logo: "text-orange-600" },
      { name: "SANSUI", logo: "text-gray-800" },
      { name: "BAJAJ FINSERV", logo: "text-blue-600" }
    ];
  
    return (
      <section id="clients" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/50 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-amber-100/30 to-orange-100/30 rounded-full blur-3xl -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-100/30 to-indigo-100/30 rounded-full blur-3xl translate-x-48 translate-y-48"></div>
  
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Meet Our <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-transparent bg-clip-text">Clients</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Trusted by leading brands and companies across various industries
            </p>
          </div>
  
          {/* Clients Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-12">
            {clients.map((client, index) => (
              <div 
                key={index}
                className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl border border-gray-100 hover:border-amber-200 transition-all duration-300 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-center h-20">
                  <div className={`text-2xl font-bold ${client.logo} group-hover:scale-110 transition-transform duration-300 text-center`}>
                    {client.name}
                  </div>
                </div>
                
                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
  
          {/* Stats Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-white">
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold text-amber-400">500+</div>
                <div className="text-blue-100">Happy Clients</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold text-amber-400">1M+</div>
                <div className="text-blue-100">Packages Delivered</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold text-amber-400">50+</div>
                <div className="text-blue-100">Cities Covered</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold text-amber-400">24/7</div>
                <div className="text-blue-100">Customer Support</div>
              </div>
            </div>
          </div>
  
          {/* Testimonial */}
          <div className="text-center mt-16">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg max-w-3xl mx-auto">
              <p className="text-gray-700 text-lg italic mb-4">
                "Prime Time Express has been our trusted logistics partner for over 5 years. Their reliability and professionalism are unmatched."
              </p>
              <div className="text-amber-600 font-semibold">- Fortune 500 Client</div>
            </div>
          </div>
        </div>
      </section>
    );
  };
  
  export default Clients;
  