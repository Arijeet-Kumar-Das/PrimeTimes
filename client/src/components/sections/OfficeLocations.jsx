import { FiHome, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';

const OfficeLocations = () => {
  const mainOffices = [
    {
      type: 'Head Office',
      address: 'Prime Time Express, H.P. Brahmachari Road, Opp Chilardi Hotel, Paltan Bazar, Guwahati - 781008',
      phones: ['+91 9864057556', '+91 9706057556'],
      email: 'ho.guwahati@primetimeexpress.co.in',
      gradient: 'from-blue-600 to-indigo-700'
    },
    {
      type: 'Corporate Office',
      address: 'House Number H-78 Main Vasant Kunj Road, Near SBI ATM, Mahipalpur, New Delhi-110037 (Mata Chowk), NEW DELHI',
      phones: ['+91 9873305986'],
      email: 'delhi@primetimeexpress.co.in',
      gradient: 'from-amber-500 to-orange-600'
    }
  ];

  const regionalOffices = [
    {
      city: 'Kolkata Office',
      address: '82, HEM Chandra Naskar Road, KOLKATA',
      phones: ['+91 9073307390', '+91 9073307391'],
      email: 'kolkata@primetimeexpress.co.in'
    },
    {
      city: 'Patna Office',
      address: '1st Floor, A Block, Chanakya Plaza, Kankadbagh Main Road, Patna - 800020',
      phones: [],
      email: ''
    },
    {
      city: 'Ranchi Office',
      address: '1st Floor, Shahu Complex, Opposite Ashok Nagar, Gate No.1 Ranchi - 834002',
      phones: [],
      email: ''
    },
    {
      city: 'Bhubaneshawar Office',
      address: '10, Ashok Nagar, Back Side of Raymond Showroom, Bhubaneshwar-751009',
      phones: [],
      email: ''
    }
  ];

  const contactInfo = {
    website: 'www.primetimeexpress.co.in',
    phone: '+91 9864057556',
    emails: [
      'primetimeexpress1@gmail.com',
      'delhi@primetimeexpress.co.in',
      'kolkata@primetimeexpress.co.in'
    ]
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50/30 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-amber-100/30 to-orange-100/30 rounded-full blur-3xl -translate-x-48 -translate-y-48"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-100/30 to-indigo-100/30 rounded-full blur-3xl translate-x-48 translate-y-48"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-transparent bg-clip-text">Offices</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Visit us at any of our office locations or get in touch through multiple communication channels
          </p>
        </div>

        {/* Main Offices */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {mainOffices.map((office, index) => (
            <div key={index} className={`bg-gradient-to-br ${office.gradient} rounded-3xl p-8 text-white shadow-2xl`}>
              <div className="flex items-center space-x-3 mb-6">
                <FiHome className="text-3xl text-amber-300" />
                <h3 className="text-2xl font-bold">{office.type}</h3>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <FiMapPin className="text-amber-300 mt-1 flex-shrink-0" />
                    <p className="text-white/90 leading-relaxed">{office.address}</p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <FiPhone className="text-amber-300" />
                    <div className="space-y-1">
                      {office.phones.map((phone, i) => (
                        <div key={i} className="text-white/90">{phone}</div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <FiMail className="text-amber-300" />
                    <a href={`mailto:${office.email}`} className="text-white/90 hover:text-amber-300 transition-colors">
                      {office.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Regional Offices */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-800 text-center mb-12">Regional Offices</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {regionalOffices.map((office, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                <div className="mb-4">
                  <h4 className="text-lg font-bold text-gray-800 mb-2 border-b-2 border-amber-400 pb-2 inline-block">
                    {office.city}
                  </h4>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <FiHome className="text-amber-500 mt-1 text-sm flex-shrink-0" />
                    <p className="text-gray-600 text-sm leading-relaxed">{office.address}</p>
                  </div>

                  {office.phones.length > 0 && (
                    <div className="flex items-start space-x-2">
                      <FiPhone className="text-amber-500 mt-1 text-sm" />
                      <div className="text-gray-600 text-sm">
                        {office.phones.map((phone, i) => (
                          <div key={i}>{phone}</div>
                        ))}
                      </div>
                    </div>
                  )}

                  {office.email && (
                    <div className="flex items-center space-x-2">
                      <FiMail className="text-amber-500 text-sm" />
                      <a href={`mailto:${office.email}`} className="text-blue-600 hover:text-blue-800 transition-colors text-sm">
                        {office.email}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info Banner */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-3xl p-8 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center text-white">
            <div className="space-y-2">
              <FiMapPin className="text-3xl mx-auto mb-2" />
              <div className="font-bold text-lg">Website</div>
              <a href={`https://${contactInfo.website}`} className="text-amber-100 hover:text-white transition-colors">
                {contactInfo.website}
              </a>
            </div>
            
            <div className="space-y-2">
              <FiPhone className="text-3xl mx-auto mb-2" />
              <div className="font-bold text-lg">Call Us</div>
              <div className="text-amber-100">{contactInfo.phone}</div>
            </div>
            
            <div className="space-y-2">
              <FiMail className="text-3xl mx-auto mb-2" />
              <div className="font-bold text-lg">Email Us</div>
              <div className="space-y-1 text-amber-100">
                {contactInfo.emails.slice(0, 2).map((email, i) => (
                  <div key={i} className="text-sm">
                    <a href={`mailto:${email}`} className="hover:text-white transition-colors">
                      {email}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfficeLocations;
