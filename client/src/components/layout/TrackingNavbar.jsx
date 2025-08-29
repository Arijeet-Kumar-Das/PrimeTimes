import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX, FiGlobe, FiArrowLeft, FiPhone } from 'react-icons/fi';

const TrackingNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Client Login', href: '/client-login' },
    { name: 'Employee Login', href: '/employee-login' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <FiGlobe className="text-white text-xl" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
            </div>
            <div className="text-gray-800">
              <div className="font-bold text-lg tracking-wide">PTE</div>
              <div className="text-xs tracking-widest opacity-90">PRIME TIME EXPRESS</div>
            </div>
          </Link>

          {/* Phone Number */}
          <div className="hidden lg:flex items-center space-x-2 text-gray-600">
            <FiPhone size={16} />
            <span className="text-sm font-medium">Call Us: +91 361 2519823</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-gray-700 hover:text-blue-600 text-sm font-medium transition-colors duration-200 relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </div>
          </div>

          {/* Back Button */}
          <div className="hidden lg:block">
            <Link
              to="/"
              className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <FiArrowLeft size={16} />
              <span>BACK</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 p-2 rounded-md hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-6 space-y-4">
            <div className="flex items-center space-x-2 text-gray-600 pb-4 border-b border-gray-200">
              <FiPhone size={16} />
              <span className="text-sm">Call Us: +91 361 2519823</span>
            </div>
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="block text-gray-700 hover:text-blue-600 text-sm font-medium py-2 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/"
              className="flex items-center justify-center space-x-2 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold text-sm mt-6"
              onClick={() => setIsOpen(false)}
            >
              <FiArrowLeft size={16} />
              <span>BACK</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default TrackingNavbar;
