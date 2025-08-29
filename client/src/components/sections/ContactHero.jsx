import { FiChevronRight, FiPhone, FiMail, FiClock } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const ContactHero = () => {
  return (
    <section className="relative h-[500px] bg-gradient-to-r from-blue-700 via-indigo-800 to-purple-900 overflow-hidden">
      {/* Overlay for dark effect */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 h-full flex flex-col justify-center">
        <div className="text-center space-y-8">
          
          {/* Breadcrumb */}
          <div className="flex items-center justify-center space-x-2 text-white/80 text-sm tracking-wide">
            <Link 
              to="/" 
              className="hover:text-amber-400 transition-colors duration-200"
            >
              Home
            </Link>
            <FiChevronRight size={16} className="text-white/60" />
            <span className="text-amber-400 font-medium">Contact</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-md tracking-tight">
            Get in Touch
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            We're here to assist you with all your logistics and courier service needs.
          </p>

          {/* Quick Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-10">
            {[
              {
                icon: <FiPhone className="text-3xl text-amber-400" />,
                title: "Call Us",
                detail: "+91 9864057556",
              },
              {
                icon: <FiMail className="text-3xl text-amber-400" />,
                title: "Email Us",
                detail: "info@primetimeexpress.co.in",
              },
              {
                icon: <FiClock className="text-3xl text-amber-400" />,
                title: "Working Hours",
                detail: "24/7 Support",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl hover:bg-white/20 transition-all duration-300"
              >
                <div className="flex justify-center mb-3">{item.icon}</div>
                <div className="text-white font-semibold text-base mb-1">{item.title}</div>
                <div className="text-blue-100 text-sm">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </section>
  );
};

export default ContactHero;
