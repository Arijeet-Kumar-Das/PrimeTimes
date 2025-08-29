import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiGlobe, FiArrowLeft } from 'react-icons/fi';

const PageNavbar = ({ currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Function to handle navigation to home sections
  const handleSectionNavigation = (sectionId) => {
    if (location.pathname === '/') {
      // If already on home page, just scroll
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      // Navigate to home page with section hash
      navigate(`/#${sectionId}`);
    }
  };

  // Navigation items that scroll to sections on home page
  const sectionNavItems = [
    { name: 'HOME', section: 'hero' },
    { name: 'ABOUT', section: 'about' },
    { name: 'SERVICES', section: 'services' },
    { name: 'CLIENTS', section: 'clients' },
  ];

  // Navigation items that go to separate pages
  const routeNavItems = [
    { name: 'NETWORK', href: '/network' },
    { name: 'SERVICEABLE PINCODE', href: '/serviceable-pincode' },
    { name: 'CONTACT', href: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-white/10">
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
            <div className="text-white">
              <div className="font-bold text-lg tracking-wide">PTE</div>
              <div className="text-xs tracking-widest opacity-90">PRIME TIME EXPRESS</div>
            </div>
          </Link>

          {/* Back to Home Button - Mobile */}
          <div className="lg:hidden">
            <Link
              to="/"
              className="flex items-center space-x-2 text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-full transition-colors text-sm"
            >
              <FiArrowLeft size={16} />
              <span>Home</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="flex items-center space-x-8">
              {/* Section Navigation (Home sections) */}
              {sectionNavItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleSectionNavigation(item.section)}
                  className={`text-sm font-medium transition-colors duration-200 relative group ${
                    (currentPage === 'home' && item.section === 'hero') || 
                    (location.hash === `#${item.section}`)
                      ? 'text-amber-400'
                      : 'text-white hover:text-amber-400'
                  }`}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
              
              {/* Route Navigation (Separate pages) */}
              {routeNavItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm font-medium transition-colors duration-200 relative group ${
                    item.href === `/${currentPage}`
                      ? 'text-amber-400'
                      : 'text-white hover:text-amber-400'
                  }`}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              to="/tracking"
              className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              TRACKING
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 rounded-md hover:bg-white/10 transition-colors ml-4"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-slate-900/95 backdrop-blur-md border-t border-white/10">
          <div className="px-4 py-6 space-y-4">
            {/* Section Navigation - Mobile */}
            {sectionNavItems.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  handleSectionNavigation(item.section);
                  setIsOpen(false);
                }}
                className={`block w-full text-left text-sm font-medium transition-colors py-2 ${
                  (currentPage === 'home' && item.section === 'hero') || 
                  (location.hash === `#${item.section}`)
                    ? 'text-amber-400'
                    : 'text-white hover:text-amber-400'
                }`}
              >
                {item.name}
              </button>
            ))}
            
            {/* Route Navigation - Mobile */}
            {routeNavItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`block text-sm font-medium transition-colors py-2 ${
                  item.href === `/${currentPage}`
                    ? 'text-amber-400'
                    : 'text-white hover:text-amber-400'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            
            <Link
              to="/tracking"
              className="block bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-3 rounded-full font-semibold text-sm text-center mt-6"
              onClick={() => setIsOpen(false)}
            >
              TRACKING
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default PageNavbar;
