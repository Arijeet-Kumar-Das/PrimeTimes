import { FiTruck, FiAward, FiUsers, FiClock, FiCheck, FiStar } from 'react-icons/fi';

const About = () => {
  const features = [
    {
      icon: FiTruck,
      title: "Since 1984",
      description: "Over 40 years of trusted service",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: FiAward,
      title: "Government Registered",
      description: "Officially registered with Assam Government",
      color: "from-green-500 to-green-600"
    },
    {
      icon: FiUsers,
      title: "Expert Team",
      description: "Well-trained and experienced professionals",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: FiClock,
      title: "On-Time Delivery",
      description: "Commitment to timely service delivery",
      color: "from-amber-500 to-amber-600"
    }
  ];

  const achievements = [
    { icon: FiCheck, text: "ISO Certified Company" },
    { icon: FiStar, text: "Award Winning Service" },
    { icon: FiTruck, text: "Express Delivery Network" }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50/30 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-amber-100/30 to-orange-100/30 rounded-full blur-3xl -translate-x-48 -translate-y-48"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-100/30 to-indigo-100/30 rounded-full blur-3xl translate-x-48 translate-y-48"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-amber-400 to-orange-500 text-transparent bg-clip-text mb-4">
            <h2 className="text-4xl md:text-5xl font-bold">About Us</h2>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Leading the courier industry with trust, reliability, and excellence since 1984
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          
          {/* Left side - Enhanced Illustration */}
          <div className="relative order-2 lg:order-1">
            <div className="relative z-10">
              {/* Main card */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-all duration-500">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center">
                  {/* Company logo area */}
                  <div className="relative mb-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl mx-auto flex items-center justify-center shadow-lg">
                      <FiTruck className="text-4xl text-white" />
                    </div>
                    {/* Pulse effect */}
                    <div className="absolute inset-0 bg-amber-400/20 rounded-3xl animate-ping"></div>
                  </div>
                  
                  <h3 className="text-3xl font-bold text-white mb-2">Prime Time Express</h3>
                  <p className="text-blue-100 text-lg mb-6">Leading Courier Service</p>
                  
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-xl p-4">
                      <div className="text-2xl font-bold text-amber-400">40+</div>
                      <div className="text-xs text-blue-100">Years Experience</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4">
                      <div className="text-2xl font-bold text-amber-400">500+</div>
                      <div className="text-xs text-blue-100">Happy Clients</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Better positioned floating elements */}
            <div className="absolute -top-4 -left-4 z-20">
              <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-3 shadow-xl animate-bounce">
                <FiAward className="text-white text-2xl" />
              </div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 z-20">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-4 shadow-xl">
                <div className="text-white font-bold text-center">
                  <div className="text-lg">EST.</div>
                  <div className="text-sm">1984</div>
                </div>
              </div>
            </div>

            {/* Additional floating badge */}
            <div className="absolute top-1/2 -right-8 z-20 hidden lg:block">
              <div className="bg-white rounded-full p-4 shadow-lg border-4 border-blue-100">
                <FiCheck className="text-green-500 text-xl" />
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-800">Prime Time Express</h3>
              
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p className="text-lg">
                  We have the pleasure to introduce ourselves as one of the <strong className="text-blue-600">leading couriers</strong> in this region, 
                  having a team of well-trained and experienced professionals to handle your valued document/parcel 
                  smoothly and deliver them in time as our commitment.
                </p>
                
                <p>
                  We are in this trade since <strong className="text-amber-600">1984</strong>, as such our service excels with convenience, speed, 
                  safety and reliability. We are also registered with the <strong className="text-green-600">Government of Assam</strong>.
                </p>
              </div>

              {/* Achievements list */}
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="bg-gradient-to-r from-green-400 to-green-500 rounded-full p-2">
                      <achievement.icon className="text-white text-sm" />
                    </div>
                    <span className="text-gray-700 font-medium">{achievement.text}</span>
                  </div>
                ))}
              </div>

              <button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                KNOW MORE
              </button>
            </div>
          </div>
        </div>

        {/* Features grid - Full width */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="group relative">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/40 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-4 h-full">
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <feature.icon className="text-2xl text-white" />
                </div>

                {/* Content */}
                <h4 className="font-bold text-gray-800 mb-3 text-lg group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 shadow-2xl">
            <h4 className="text-2xl font-bold text-white mb-4">Ready to Experience Excellence?</h4>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust Prime Time Express for their courier needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
                Get Started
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

export default About;
