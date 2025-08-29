import TrackingNavbar from './TrackingNavbar';

const TrackingLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-white">
      <TrackingNavbar />
      <main>{children}</main>
      {/* Simple footer for tracking page */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <span>Home</span>
              <span>|</span>
              <span>Sitemap</span>
              <span>|</span>
              <span>Contact Us</span>
            </div>
            <div className="text-sm text-gray-400">
              © Copyright 2025. Prime Time Express. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TrackingLayout;
