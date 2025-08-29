import { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import { FiMenu, FiX, FiGlobe } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollNavItems = [
    { name: 'HOME', to: 'hero' },
    { name: 'ABOUT', to: 'about' },
    { name: 'SERVICES', to: 'services' },
    { name: 'CLIENTS', to: 'clients' },
  ];

  const routeNavItems = [
    { name: 'NETWORK', href: '/network' },
    { name: 'SERVICEABLE PINCODE', href: '/serviceable-pincode' },
    { name: 'CONTACT', href: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-slate-900/90 backdrop-blur-md border-b border-white/10 shadow-lg' 
        : 'bg-transparent border-b-0'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <FiGlobe className="text-white text-xl" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
            </div>
            <div className="text-white">
              <div className="font-bold text-lg tracking-wide">PTE</div>
              <div className="text-xs tracking-widest opacity-90">PRIME TIME EXPRESS</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="flex items-center space-x-8">
              {/* Scroll Links */}
              {scrollNavItems.map((item) => (
                <ScrollLink
                  key={item.name}
                  to={item.to}
                  spy={true}
                  smooth={true}
                  offset={-100}
                  duration={500}
                  className="text-white text-sm font-medium hover:text-amber-400 transition-colors duration-200 relative group cursor-pointer"
                  activeClass="text-amber-400"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                </ScrollLink>
              ))}
              
              {/* Router Links */}
              {routeNavItems.map((item) => (
                <RouterLink
                  key={item.name}
                  to={item.href}
                  className="text-white text-sm font-medium hover:text-amber-400 transition-colors duration-200 relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                </RouterLink>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <RouterLink
              to="/tracking"
              className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              TRACKING
            </RouterLink>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 rounded-md hover:bg-white/10 transition-colors"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className={`lg:hidden absolute top-full left-0 right-0 backdrop-blur-md border-t transition-all duration-300 ${
          scrolled ? 'bg-slate-900/95 border-white/10' : 'bg-slate-900/80 border-white/5'
        }`}>
          <div className="px-4 py-6 space-y-4">
            {scrollNavItems.map((item) => (
              <ScrollLink
                key={item.name}
                to={item.to}
                spy={true}
                smooth={true}
                offset={-100}
                duration={500}
                className="block text-white text-sm font-medium hover:text-amber-400 transition-colors py-2 cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </ScrollLink>
            ))}
            {routeNavItems.map((item) => (
              <RouterLink
                key={item.name}
                to={item.href}
                className="block text-white text-sm font-medium hover:text-amber-400 transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </RouterLink>
            ))}
            <RouterLink
              to="/tracking"
              className="block bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-3 rounded-full font-semibold text-sm text-center mt-6"
              onClick={() => setIsOpen(false)}
            >
              TRACKING
            </RouterLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
