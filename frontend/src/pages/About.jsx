import React from 'react';
import { FaShieldAlt, FaUsers, FaHandshake, FaBuilding, FaClock, FaPhone, FaEnvelope, FaMapMarkerAlt, FaAward } from 'react-icons/fa';

const About = () => {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section - Using Gradient Instead of Image */}
      <div className="relative h-64 rounded-lg overflow-hidden mb-8 bg-gradient-to-r from-blue-800 to-blue-600">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold">About Nairobi CBD Bank</h1>
            <p className="text-lg mt-2">Your Trusted Banking Partner Since 2024</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Our Story */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">🏦 Our Story</h2>
          <p className="text-gray-700 leading-relaxed">
            Nairobi CBD Bank has been serving the financial needs of Kenyans since our establishment 
            in the heart of Nairobi. Located on Kenyatta Avenue, we have grown to become a trusted 
            banking partner for individuals and businesses across the country.
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            With our commitment to excellence and customer service, we provide innovative banking 
            solutions that empower our customers to achieve their financial goals.
          </p>
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 text-gray-600">
              <FaMapMarkerAlt className="text-blue-600" />
              <span>📍 Kenyatta Avenue, Nairobi CBD</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <FaClock className="text-blue-600" />
              <span>🕐 Mon-Fri: 8:00 AM - 5:00 PM</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <FaPhone className="text-blue-600" />
              <span>📞 0723582548</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <FaEnvelope className="text-blue-600" />
              <span>📧 info@nairobigbd.bank</span>
            </div>
          </div>
        </div>

        {/* Our Mission */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">🎯 Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            To provide accessible, secure, and innovative banking solutions that empower our customers 
            to achieve their financial goals while contributing to the economic growth of Kenya.
          </p>
          <div className="mt-6">
            <h3 className="font-semibold text-lg mb-3">Core Values</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <FaShieldAlt className="text-2xl text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-semibold">Security</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <FaUsers className="text-2xl text-green-600 mx-auto mb-2" />
                <p className="text-sm font-semibold">Customer First</p>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <FaHandshake className="text-2xl text-purple-600 mx-auto mb-2" />
                <p className="text-sm font-semibold">Integrity</p>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <FaAward className="text-2xl text-yellow-600 mx-auto mb-2" />
                <p className="text-sm font-semibold">Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <div className="card text-center">
          <p className="text-3xl font-bold text-blue-600">1000+</p>
          <p className="text-gray-600">Customers</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-green-600">20+</p>
          <p className="text-gray-600">Branches</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-purple-600">50+</p>
          <p className="text-gray-600">Staff Members</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-yellow-600">10+</p>
          <p className="text-gray-600">Years of Service</p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="card mb-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Why Choose Nairobi CBD Bank</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaShieldAlt className="text-2xl" />
            </div>
            <h3 className="text-lg font-semibold">Secure Banking</h3>
            <p className="text-gray-600 text-sm">State-of-the-art security for all your financial transactions</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaUsers className="text-2xl" />
            </div>
            <h3 className="text-lg font-semibold">Dedicated Support</h3>
            <p className="text-gray-600 text-sm">24/7 customer support for all your banking needs</p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 text-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaHandshake className="text-2xl" />
            </div>
            <h3 className="text-lg font-semibold">Trust & Integrity</h3>
            <p className="text-gray-600 text-sm">Building lasting relationships with our customers</p>
          </div>
        </div>
      </div>

      {/* Location Card */}
      <div className="card p-6">
        <div className="text-center">
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-2">📍 Visit Our Main Branch</h3>
            <p className="text-gray-600">Kenyatta Avenue, Nairobi CBD</p>
            <p className="text-gray-600">📞 0723582548</p>
            <p className="text-gray-600">🕐 Mon-Fri: 8:00 AM - 5:00 PM | Sat: 9:00 AM - 1:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;