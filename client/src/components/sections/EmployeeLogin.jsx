import { useState } from 'react';
import { FiUser, FiLock, FiLogIn, FiEye, FiEyeOff, FiUsers } from 'react-icons/fi';
import toast from 'react-hot-toast';

const EmployeeLogin = () => {
  const [formData, setFormData] = useState({
    userId: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login process
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('Login successful! Redirecting to employee dashboard...');
      // Here you would redirect to employee dashboard
    } catch (error) {
      toast.error('Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-amber-200/30 to-orange-200/30 rounded-full blur-3xl -translate-x-48 -translate-y-48"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-orange-300/20 to-red-300/20 rounded-full blur-3xl translate-x-48 translate-y-48"></div>
      
      {/* Floating employee/admin elements */}
      <div className="absolute top-20 left-20 opacity-20">
        <div className="w-24 h-24 bg-amber-200 rounded-full flex items-center justify-center">
          <FiUsers className="text-3xl text-amber-600" />
        </div>
      </div>
      <div className="absolute top-40 right-32 opacity-20">
        <div className="w-32 h-32 bg-orange-200 rounded-full flex items-center justify-center">
          <div className="text-2xl">📊</div>
        </div>
      </div>
      <div className="absolute bottom-32 left-40 opacity-20">
        <div className="w-20 h-20 bg-amber-300 rounded-full flex items-center justify-center">
          <div className="text-xl">🏢</div>
        </div>
      </div>
      <div className="absolute bottom-20 right-20 opacity-20">
        <div className="w-28 h-28 bg-orange-300 rounded-full flex items-center justify-center">
          <div className="text-2xl">👥</div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 py-6 shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">Prime Time Express</h1>
        </div>
      </div>

      <div className="flex items-center justify-center py-16 px-4">
        <div className="w-full max-w-4xl">
          
          {/* Main Login Card */}
          <div className="bg-white rounded-3xl shadow-2xl border-4 border-amber-200 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              
              {/* Left Side - Branding */}
              <div className="bg-gradient-to-br from-amber-600 to-orange-700 p-12 text-white relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center space-x-3 mb-8">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                      <FiUsers className="text-2xl text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">PRIME TIME EXPRESS</h2>
                      <p className="text-amber-100">Employee Portal</p>
                    </div>
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-4">Welcome to Employee Login</h3>
                  <p className="text-amber-100 text-lg mb-8 leading-relaxed">
                    Access your employee dashboard, manage operations, track performance, and handle administrative tasks.
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-sm">✓</span>
                      </div>
                      <span className="text-amber-100">Operations management</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-sm">✓</span>
                      </div>
                      <span className="text-amber-100">Performance analytics</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-sm">✓</span>
                      </div>
                      <span className="text-amber-100">Administrative tools</span>
                    </div>
                  </div>
                </div>

                {/* Background pattern */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
              </div>

              {/* Right Side - Login Form */}
              <div className="p-12">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                    <FiUsers className="text-2xl text-amber-600" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-800 mb-2">Employee Login</h4>
                  <p className="text-gray-600">Access your employee dashboard</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      <FiUser className="inline mr-2 text-amber-600" />
                      User ID:
                    </label>
                    <input
                      type="text"
                      name="userId"
                      value={formData.userId}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-amber-500 focus:outline-none bg-gray-50 text-gray-800 transition-colors"
                      placeholder="Enter your Employee ID"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      <FiLock className="inline mr-2 text-amber-600" />
                      Password:
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-amber-500 focus:outline-none bg-gray-50 text-gray-800 pr-12 transition-colors"
                        placeholder="Enter your Password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-amber-600"
                      >
                        {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                        <span>LOGGING IN...</span>
                      </>
                    ) : (
                      <>
                        <FiLogIn size={20} />
                        <span>LOGIN</span>
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-8 text-center">
                  <p className="text-gray-600 text-sm">
                    Forgot password? <a href="/contact" className="text-amber-600 hover:text-amber-800 font-semibold">Contact IT Support</a>
                  </p>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                  <p className="text-gray-500 text-xs">
                    Product by: <span className="font-semibold text-amber-600">Sagar Informatics Pvt. Ltd.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmployeeLogin;
