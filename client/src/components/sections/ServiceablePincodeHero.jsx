import { FiChevronRight, FiSearch, FiMapPin } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const ServiceablePincodeHero = () => {
  const [pincode, setPincode] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  // Static data for demo
  const serviceableData = {
    '110034': { city: 'New Delhi', state: 'Delhi', serviceable: true, deliveryTime: '1-2 days' },
    '110065': { city: 'New Delhi', state: 'Delhi', serviceable: true, deliveryTime: '1-2 days' },
    '781001': { city: 'Guwahati', state: 'Assam', serviceable: true, deliveryTime: 'Next day' },
    '781003': { city: 'Guwahati', state: 'Assam', serviceable: true, deliveryTime: 'Next day' },
    '400001': { city: 'Mumbai', state: 'Maharashtra', serviceable: true, deliveryTime: '2-3 days' },
    '560001': { city: 'Bangalore', state: 'Karnataka', serviceable: true, deliveryTime: '2-3 days' },
    '700001': { city: 'Kolkata', state: 'West Bengal', serviceable: true, deliveryTime: '1-2 days' },
    '600001': { city: 'Chennai', state: 'Tamil Nadu', serviceable: true, deliveryTime: '2-3 days' },
    '500001': { city: 'Hyderabad', state: 'Telangana', serviceable: true, deliveryTime: '2-3 days' },
    '411001': { city: 'Pune', state: 'Maharashtra', serviceable: true, deliveryTime: '2-3 days' },
    '123456': { city: 'Remote Area', state: 'Example State', serviceable: false, deliveryTime: 'N/A' }
  };

  const handleSearch = () => {
    if (!pincode.trim()) return;
    
    setIsSearching(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const result = serviceableData[pincode] || {
        city: 'Unknown',
        state: 'Unknown',
        serviceable: false,
        deliveryTime: 'N/A'
      };
      setSearchResult(result);
      setIsSearching(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-800 overflow-hidden">
      {/* Background airplane image overlay */}
      <div className="absolute inset-0 bg-black/30"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400"%3E%3Cpath d="M600 50L500 200L600 350L700 200Z" fill="white" opacity="0.1"/%3E%3C/svg%3E")'
        }}
      ></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
          
          {/* Left Content */}
          <div className="space-y-8">
            {/* Breadcrumb */}
            <div className="flex items-center space-x-2 text-white/80 text-sm">
              <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
              <FiChevronRight size={16} />
              <span className="text-amber-400">Serviceable Pincode</span>
            </div>

            {/* Title */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                SERVICEABLE
                <span className="block text-transparent bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text">
                  PINCODE
                </span>
              </h1>
              
              <p className="text-xl text-blue-100 leading-relaxed max-w-xl">
                Check if we deliver to your location. Enter your pincode to verify serviceability and delivery timelines.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="text-3xl font-bold text-amber-400">28,000+</div>
                <div className="text-blue-100 text-sm">Pin Codes Covered</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="text-3xl font-bold text-amber-400">All India</div>
                <div className="text-blue-100 text-sm">Network Coverage</div>
              </div>
            </div>
          </div>

          {/* Right - Search Section */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
            {/* Header Badge */}
            <div className="flex items-center space-x-3 bg-red-600 rounded-2xl p-4 mb-8">
              <FiMapPin className="text-white text-2xl" />
              <div className="text-white">
                <div className="font-bold text-lg">Pincode Serviceability</div>
                <div className="text-red-100 text-sm">Where We Deliver</div>
              </div>
            </div>

            {/* Search Form */}
            <div className="space-y-6">
              <div>
                <label className="block text-white font-semibold mb-3 text-lg">
                  Enter your Pincode to check the Serviceability
                </label>
                
                <div className="flex space-x-3">
                  <input
                    type="text"
                    placeholder="Enter PIN Code"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    onKeyPress={handleKeyPress}
                    className="flex-1 px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-amber-400 focus:outline-none text-lg bg-white/90 backdrop-blur-sm"
                    maxLength="6"
                  />
                  <button
                    onClick={handleSearch}
                    disabled={isSearching || !pincode.trim()}
                    className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-2"
                  >
                    {isSearching ? (
                      <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                    ) : (
                      <FiSearch size={20} />
                    )}
                    <span>{isSearching ? 'Searching...' : 'Search'}</span>
                  </button>
                </div>

                <p className="text-blue-100 text-sm mt-3">
                  <strong>Correct Pincode Formats:</strong> 110034, 110065, 781001, 400001, etc.
                </p>
              </div>

              {/* Search Results */}
              {searchResult && (
                <div className={`rounded-2xl p-6 border-2 ${
                  searchResult.serviceable 
                    ? 'bg-green-50/20 border-green-400' 
                    : 'bg-red-50/20 border-red-400'
                } backdrop-blur-sm`}>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`w-4 h-4 rounded-full ${
                      searchResult.serviceable ? 'bg-green-400' : 'bg-red-400'
                    }`}></div>
                    <span className={`font-bold text-lg ${
                      searchResult.serviceable ? 'text-green-200' : 'text-red-200'
                    }`}>
                      {searchResult.serviceable ? 'Serviceable Area' : 'Not Serviceable'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-white">
                    <div>
                      <div className="text-blue-200 text-sm">Pincode</div>
                      <div className="font-semibold">{pincode}</div>
                    </div>
                    <div>
                      <div className="text-blue-200 text-sm">City</div>
                      <div className="font-semibold">{searchResult.city}</div>
                    </div>
                    <div>
                      <div className="text-blue-200 text-sm">State</div>
                      <div className="font-semibold">{searchResult.state}</div>
                    </div>
                    <div>
                      <div className="text-blue-200 text-sm">Delivery Time</div>
                      <div className="font-semibold">{searchResult.deliveryTime}</div>
                    </div>
                  </div>

                  {searchResult.serviceable && (
                    <div className="mt-6 pt-4 border-t border-white/20">
                      <button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
                        Book Shipment
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Sample Pincodes */}
              <div className="bg-white/5 rounded-2xl p-4">
                <h4 className="text-white font-semibold mb-3">Try Sample Pincodes:</h4>
                <div className="flex flex-wrap gap-2">
                  {['110034', '110065', '781001', '400001', '560001', '700001'].map((code) => (
                    <button
                      key={code}
                      onClick={() => setPincode(code)}
                      className="bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded-lg text-sm transition-colors border border-white/20 hover:border-amber-400"
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceablePincodeHero;
