import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent successfully! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">Contact Us</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-blue-600 text-xl mt-1" />
                <div>
                  <p className="font-medium">Main Branch</p>
                  <p className="text-gray-600">Kenyatta Avenue, Nairobi CBD</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FaPhone className="text-blue-600 text-xl mt-1" />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-gray-600">0723582548</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FaEnvelope className="text-blue-600 text-xl mt-1" />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-gray-600">info@nairobigbd.bank</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FaClock className="text-blue-600 text-xl mt-1" />
                <div>
                  <p className="font-medium">Working Hours</p>
                  <p className="text-gray-600">Mon-Fri: 8:00 AM - 5:00 PM</p>
                  <p className="text-gray-600">Sat: 9:00 AM - 1:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="card p-0 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1575534320258-05f0bc5eb5e4?w=600&h=300&fit=crop"
              alt="Nairobi CBD Map"
              className="w-full h-64 object-cover"
            />
            <div className="p-4 text-center text-gray-600">
              <p className="font-medium">📍 Kenyatta Avenue, Nairobi CBD</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Send us a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Full Name</label>
              <input
                name="name"
                type="text"
                required
                className="input-field"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                name="email"
                type="email"
                required
                className="input-field"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <input
                name="phone"
                type="text"
                className="input-field"
                value={formData.phone}
                onChange={handleChange}
                placeholder="0723582548"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                name="message"
                rows="4"
                required
                className="input-field"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message here..."
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;