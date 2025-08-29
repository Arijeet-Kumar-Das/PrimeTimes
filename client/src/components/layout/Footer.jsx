import { Link } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import { 
  FiFacebook, 
  FiInstagram, 
  FiTwitter, 
  FiLinkedin,
  FiMail, 
  FiPhone, 
  FiMapPin,
  FiGlobe,
  FiTruck,
  FiClock,
  FiShield
} from 'react-icons/fi';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', to: 'hero', type: 'scroll' },
    { name: 'About', to: 'about', type: 'scroll' },
    { name: 'Services', to: 'services', type: 'scroll' },
    { name: 'Clients', to: 'clients', type: 'scroll' },
  ];

  const pageLinks = [
    { name: 'Network', href: '/network' },
    { name: 'Serviceable Pincode', href: '/serviceable-pincode' },
    { name: 'Contact', href: '/contact' },
    { name: 'Tracking', href: '/tracking' },
  ];

  const services = [
    { name: 'Door To Door', icon: FiTruck },
    { name: 'Air Freight', icon: FiGlobe },
    { name: 'Rail Freight', icon: FiClock },
    { name: 'Surface Freight', icon: FiShield },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: FiFacebook, href: '#', color: 'hover:bg-blue-600' },
    { name: 'Instagram', icon: FiInstagram, href: '#', color: 'hover:bg-pink-600' },
    { name: 'Twitter', icon: FiTwitter, href: '#', color: 'hover:bg-blue-400' },
    { name: 'LinkedIn', icon: FiLinkedin, href: '#', color: 'hover:bg-blue-700' },
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-amber-500/5 to-orange-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-500/5 to-indigo-500/5 rounded-full blur-3xl"></div>

      <div className="relative">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Company Info */}
            <div className="lg:col-span-1 space-y-6">
              {/* Logo */}
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                    <FiGlobe className="text-white text-2xl" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
                </div>
                <div className="text-white">
                  <div className="font-bold text-xl tracking-wide">PTE</div>
                  <div className="text-sm tracking-widest opacity-90">PRIME TIME EXPRESS</div>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed">
                Leading courier service since 1984, providing reliable and efficient logistics solutions across India with 28000+ pin codes coverage.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-400">
                  <FiMail className="text-amber-400" />
                  <span className="text-sm">info@primetimeexpress.com</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <FiPhone className="text-amber-400" />
                  <span className="text-sm">+91 123 456 7890</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <FiMapPin className="text-amber-400" />
                  <span className="text-sm">Guwahati, Assam, India</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white border-b-2 border-amber-400 pb-2 inline-block">
                Quick Links
              </h3>
              <div className="space-y-3">
                {quickLinks.map((link, index) => (
                  <ScrollLink
                    key={index}
                    to={link.to}
                    spy={true}
                    smooth={true}
                    offset={-100}
                    duration={500}
                    className="block text-gray-400 hover:text-amber-400 transition-colors duration-200 cursor-pointer text-sm"
                  >
                    {link.name}
                  </ScrollLink>
                ))}
                {pageLinks.slice(0, 2).map((link, index) => (
                  <Link
                    key={index}
                    to={link.href}
                    className="block text-gray-400 hover:text-amber-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Services */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white border-b-2 border-amber-400 pb-2 inline-block">
                Our Services
              </h3>
              <div className="space-y-3">
                {services.map((service, index) => (
                  <div key={index} className="flex items-center space-x-3 text-gray-400 hover:text-amber-400 transition-colors duration-200 cursor-pointer group">
                    <service.icon className="text-amber-400 group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-sm">{service.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Connect & Newsletter */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white border-b-2 border-amber-400 pb-2 inline-block">
                Connect With Us
              </h3>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 bg-gray-700 ${social.color} rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                    title={social.name}
                  >
                    <social.icon className="text-white text-lg" />
                  </a>
                ))}
              </div>

              {/* Newsletter */}
              <div className="space-y-3">
                <h4 className="text-white font-semibold">Stay Updated</h4>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-full text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 text-sm"
                  />
                  <button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 px-6 py-2 rounded-r-full text-white font-semibold transition-all duration-300 text-sm">
                    Subscribe
                  </button>
                </div>
              </div>

              {/* Additional Links */}
              <div className="space-y-2">
                {pageLinks.slice(2).map((link, index) => (
                  <Link
                    key={index}
                    to={link.href}
                    className="block text-gray-400 hover:text-amber-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-12 pt-8 border-t border-gray-700">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-amber-400">40+</div>
                <div className="text-gray-400 text-sm">Years Experience</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-amber-400">28K+</div>
                <div className="text-gray-400 text-sm">Pin Codes</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-amber-400">500+</div>
                <div className="text-gray-400 text-sm">Happy Clients</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-amber-400">24/7</div>
                <div className="text-gray-400 text-sm">Support</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 bg-black/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              
              {/* Navigation Links */}
              <div className="flex flex-wrap justify-center md:justify-start items-center space-x-1 text-gray-400 text-sm">
                {[...quickLinks, ...pageLinks].slice(0, 5).map((link, index, array) => (
                  <span key={index} className="flex items-center">
                    {link.type === 'scroll' ? (
                      <ScrollLink
                        to={link.to}
                        spy={true}
                        smooth={true}
                        offset={-100}
                        duration={500}
                        className="hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        {link.name}
                      </ScrollLink>
                    ) : (
                      <Link
                        to={link.href}
                        className="hover:text-amber-400 transition-colors"
                      >
                        {link.name}
                      </Link>
                    )}
                    {index < array.length - 1 && (
                      <span className="mx-3 text-gray-600">|</span>
                    )}
                  </span>
                ))}
              </div>

              {/* Copyright */}
              <div className="text-gray-400 text-sm">
                © 2025 Prime Time Express. All rights reserved.
              </div>
            </div>

            {/* Powered By */}
            <div className="mt-4 pt-4 border-t border-gray-800">
              <div className="text-center text-gray-500 text-sm">
                Powered By: <span className="text-amber-400 font-semibold">Arijeet Kumar Das</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
