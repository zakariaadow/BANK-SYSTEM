import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaShieldAlt, FaUsers, FaHandshake, FaBuilding, 
  FaMapMarkerAlt, FaPhone, FaUserPlus, FaSignInAlt
} from 'react-icons/fa';
import backgroundImage from '../assets/images/image.png';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Image - Full Width Coverage */}
      <div className="relative h-[500px] md:h-[650px] bg-gray-900 overflow-hidden">
        {/* Image - covers full width and height without distortion */}
        <img
          src={backgroundImage}
          alt="Nairobi CBD Bank"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto h-full flex items-center px-6">
          <div className="text-white max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Nairobi CBD Bank
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-gray-200">
              Your Trusted Banking Partner in the Heart of Nairobi
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-6 text-gray-300">
              <span className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-blue-400" />
                Kenyatta Avenue, Nairobi
              </span>
              <span className="flex items-center gap-2">
                <FaPhone className="text-blue-400" />
                +254-20-2211001
              </span>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/register" 
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 text-lg font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl"
              >
                <FaUserPlus />
                Open Account
              </Link>
              <Link 
                to="/login" 
                className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-all duration-300 text-lg font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl"
              >
                <FaSignInAlt />
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShieldAlt className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Banking</h3>
              <p className="text-gray-600">State-of-the-art security for your financial transactions</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUsers className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Customer First</h3>
              <p className="text-gray-600">Dedicated support for all your banking needs</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 text-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaHandshake className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Trusted Partner</h3>
              <p className="text-gray-600">Building lasting relationships with our customers</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 text-yellow-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaBuilding className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Prime Location</h3>
              <p className="text-gray-600">Conveniently located in Nairobi CBD</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <p className="text-3xl font-bold text-blue-600">1000+</p>
              <p className="text-gray-600 text-sm">Happy Customers</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <p className="text-3xl font-bold text-green-600">20+</p>
              <p className="text-gray-600 text-sm">Branches Nationwide</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <p className="text-3xl font-bold text-purple-600">50+</p>
              <p className="text-gray-600 text-sm">Dedicated Staff</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg shadow-sm">
              <p className="text-3xl font-bold text-yellow-600">10+</p>
              <p className="text-gray-600 text-sm">Years of Excellence</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-blue-800 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Banking with Us?</h2>
          <p className="text-xl mb-8 opacity-90">Join thousands of satisfied customers today</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/register" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-all duration-300 text-lg font-semibold flex items-center gap-2 shadow-lg"
            >
              <FaUserPlus />
              Open Account Now
            </Link>
            <Link 
              to="/contact" 
              className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300 text-lg font-semibold"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;