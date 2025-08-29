import { useState } from 'react';
import { FiPackage, FiSearch, FiMapPin, FiTruck, FiClock, FiCheckCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';

const TrackingForm = () => {
  const [trackingType, setTrackingType] = useState('AWB');
  const [trackingNumbers, setTrackingNumbers] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [trackingResults, setTrackingResults] = useState([]);

  // Sample tracking data
  const sampleData = {
    'AWB001': {
      awb: 'AWB001',
      status: 'In Transit',
      origin: 'Guwahati',
      destination: 'Delhi',
      currentLocation: 'Kolkata Hub',
      estimatedDelivery: '2025-08-30',
      progress: 60,
      statusColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      timeline: [
        { status: 'Package Picked Up', location: 'Guwahati', date: '2025-08-28', completed: true },
        { status: 'In Transit', location: 'Kolkata Hub', date: '2025-08-29', completed: true },
        { status: 'Out for Delivery', location: 'Delhi', date: '2025-08-30', completed: false },
        { status: 'Delivered', location: 'Delhi', date: '2025-08-30', completed: false }
      ]
    },
    'AWB002': {
      awb: 'AWB002',
      status: 'Delivered',
      origin: 'Delhi',
      destination: 'Mumbai',
      currentLocation: 'Mumbai',
      estimatedDelivery: '2025-08-29',
      progress: 100,
      statusColor: 'text-green-600',
      bgColor: 'bg-green-50',
      timeline: [
        { status: 'Package Picked Up', location: 'Delhi', date: '2025-08-27', completed: true },
        { status: 'In Transit', location: 'Mumbai Hub', date: '2025-08-28', completed: true },
        { status: 'Out for Delivery', location: 'Mumbai', date: '2025-08-29', completed: true },
        { status: 'Delivered', location: 'Mumbai', date: '2025-08-29', completed: true }
      ]
    },
    'REF123': {
      awb: 'REF123',
      status: 'Out for Delivery',
      origin: 'Bangalore',
      destination: 'Chennai',
      currentLocation: 'Chennai Hub',
      estimatedDelivery: '2025-08-29',
      progress: 80,
      statusColor: 'text-amber-600',
      bgColor: 'bg-amber-50',
      timeline: [
        { status: 'Package Picked Up', location: 'Bangalore', date: '2025-08-28', completed: true },
        { status: 'In Transit', location: 'Chennai Hub', date: '2025-08-29', completed: true },
        { status: 'Out for Delivery', location: 'Chennai', date: '2025-08-29', completed: true },
        { status: 'Delivered', location: 'Chennai', date: '2025-08-29', completed: false }
      ]
    }
  };

  const handleTrack = () => {
    if (!trackingNumbers.trim()) {
      toast.error('Please enter tracking numbers');
      return;
    }

    setIsTracking(true);

    setTimeout(() => {
      const numbers = trackingNumbers.split(',').map(num => num.trim()).filter(num => num);
      const results = numbers.map(num => {
        return sampleData[num] || {
          awb: num,
          status: 'Not Found',
          statusColor: 'text-red-600',
          bgColor: 'bg-red-50',
          error: 'Shipment not found'
        };
      });
      
      setTrackingResults(results);
      setIsTracking(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleTrack();
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full p-6 shadow-2xl">
              <FiPackage className="text-4xl text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            TRACK YOUR SHIPMENT
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Enter your tracking number to get real-time updates on your package delivery status
          </p>
        </div>

        {/* Tracking Form */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            
            {/* Form Header */}
            <div className="bg-gradient-to-r from-red-600 to-red-700 p-6">
              <div className="flex items-center space-x-4 text-white">
                <div className="bg-white/20 rounded-full p-3">
                  <FiPackage className="text-2xl" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">TRACK YOUR SHIPMENT</h2>
                  <p className="text-red-100">Get real-time updates on your package</p>
                </div>
              </div>
            </div>

            {/* Form Content */}
            <div className="p-8">
              {/* Radio Buttons */}
              <div className="flex items-center space-x-8 mb-6">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    value="AWB"
                    checked={trackingType === 'AWB'}
                    onChange={(e) => setTrackingType(e.target.value)}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 font-medium">AWB No.</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    value="Reference"
                    checked={trackingType === 'Reference'}
                    onChange={(e) => setTrackingType(e.target.value)}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 font-medium">Reference No.</span>
                </label>
              </div>

              {/* Tracking Input */}
              <div className="mb-6">
                <textarea
                  value={trackingNumbers}
                  onChange={(e) => setTrackingNumbers(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Track multiple shipments by entering numbers, separated by comma.
Example: AWB001, AWB002, REF123"
                  className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none resize-none bg-gray-50 text-gray-800 placeholder-gray-500"
                  rows="4"
                />
              </div>

              {/* Track Button */}
              <div className="text-center">
                <button
                  onClick={handleTrack}
                  disabled={isTracking}
                  className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 disabled:opacity-50 disabled:cursor-not-allowed text-white px-12 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-3 mx-auto"
                >
                  {isTracking ? (
                    <>
                      <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                      <span>TRACKING...</span>
                    </>
                  ) : (
                    <>
                      <FiSearch size={20} />
                      <span>TRACK</span>
                    </>
                  )}
                </button>
              </div>

              {/* Sample Numbers */}
              <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                <h4 className="text-sm font-semibold text-blue-800 mb-2">Try Sample Tracking Numbers:</h4>
                <div className="flex flex-wrap gap-2">
                  {['AWB001', 'AWB002', 'REF123'].map((num) => (
                    <button
                      key={num}
                      onClick={() => setTrackingNumbers(num)}
                      className="bg-white hover:bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm font-medium transition-colors border border-blue-200"
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tracking Results */}
        {trackingResults.length > 0 && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Tracking Results</h2>
            
            {trackingResults.map((result, index) => (
              <div key={index} className={`${result.bgColor} rounded-3xl p-8 border border-gray-200 shadow-lg`}>
                
                {result.error ? (
                  // Error State
                  <div className="text-center">
                    <div className="text-6xl mb-4">📦</div>
                    <h3 className="text-2xl font-bold text-red-600 mb-2">Shipment Not Found</h3>
                    <p className="text-gray-600">Tracking number: <strong>{result.awb}</strong></p>
                    <p className="text-red-500 mt-2">Please check your tracking number and try again.</p>
                  </div>
                ) : (
                  // Success State
                  <>
                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">Tracking: {result.awb}</h3>
                        <span className={`inline-flex px-4 py-2 rounded-full text-sm font-semibold ${result.statusColor} bg-white/50`}>
                          {result.status}
                        </span>
                      </div>
                      <div className="mt-4 md:mt-0 text-right">
                        <div className="text-gray-600 text-sm">Estimated Delivery</div>
                        <div className="text-lg font-bold text-gray-800">{result.estimatedDelivery}</div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-8">
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>{result.origin}</span>
                        <span>{result.destination}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-gradient-to-r from-blue-600 to-green-600 h-3 rounded-full transition-all duration-1000"
                          style={{ width: `${result.progress}%` }}
                        ></div>
                      </div>
                      <div className="text-center mt-2 text-sm text-gray-600">
                        Current Location: <strong>{result.currentLocation}</strong>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="space-y-4">
                      <h4 className="text-lg font-bold text-gray-800 mb-4">Shipment Timeline</h4>
                      {result.timeline.map((item, i) => (
                        <div key={i} className="flex items-center space-x-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            item.completed 
                              ? 'bg-green-500 text-white' 
                              : 'bg-gray-300 text-gray-500'
                          }`}>
                            {item.completed ? (
                              <FiCheckCircle size={16} />
                            ) : (
                              <div className="w-3 h-3 rounded-full bg-current"></div>
                            )}
                          </div>
                          <div className="flex-1">
                            <div className={`font-semibold ${item.completed ? 'text-gray-800' : 'text-gray-500'}`}>
                              {item.status}
                            </div>
                            <div className="text-sm text-gray-600">
                              {item.location} • {item.date}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
              <FiMapPin className="text-2xl text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Real-Time Tracking</h3>
            <p className="text-gray-600 text-sm">Get live updates on your shipment location and status</p>
          </div>
          <div className="text-center p-6">
            <div className="bg-green-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
              <FiTruck className="text-2xl text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Fast Delivery</h3>
            <p className="text-gray-600 text-sm">Express delivery services across India</p>
          </div>
          <div className="text-center p-6">
            <div className="bg-amber-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
              <FiClock className="text-2xl text-amber-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">24/7 Support</h3>
            <p className="text-gray-600 text-sm">Round the clock customer support</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrackingForm;
