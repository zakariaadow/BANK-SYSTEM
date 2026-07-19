import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FaUser, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';
import toast from 'react-hot-toast';

const PublicLayout = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/me', {
        credentials: 'include',
      });
      if (response.ok) {
        const data = await response.json();
        setUser(data);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:5000/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
      toast.success('Logged out successfully');
      setUser(null);
      navigate('/login');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="text-xl font-bold text-blue-600">
              🏦 Nairobi CBD Bank
            </Link>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
              <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
              <Link to="/about" className="text-gray-700 hover:text-blue-600">About</Link>
              <Link to="/contact" className="text-gray-700 hover:text-blue-600">Contact</Link>
              {user ? (
                <>
                  <span className="text-gray-700">
                    <FaUser className="inline mr-1" />
                    {user.username}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="text-red-600 hover:text-red-800"
                  >
                    <FaSignOutAlt className="inline mr-1" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-primary">Login</Link>
                  <Link to="/register" className="btn-secondary">Register</Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden py-4 border-t">
              <div className="flex flex-col space-y-3">
                <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
                <Link to="/about" className="text-gray-700 hover:text-blue-600">About</Link>
                <Link to="/contact" className="text-gray-700 hover:text-blue-600">Contact</Link>
                {user ? (
                  <>
                    <span className="text-gray-700">
                      <FaUser className="inline mr-1" />
                      {user.username}
                    </span>
                    <button
                      onClick={handleLogout}
                      className="text-red-600 hover:text-red-800 text-left"
                    >
                      <FaSignOutAlt className="inline mr-1" />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="btn-primary text-center">Login</Link>
                    <Link to="/register" className="btn-secondary text-center">Register</Link>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white shadow-lg mt-8">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-lg mb-2">🏦 Nairobi CBD Bank</h3>
              <p className="text-gray-600 text-sm">
                Your trusted banking partner in the heart of Nairobi.
              </p>
              <p className="text-gray-600 text-sm mt-2">
                📍 Kenyatta Avenue, Nairobi CBD
              </p>
              <p className="text-gray-600 text-sm">📞 0723582548</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Quick Links</h3>
              <ul className="text-gray-600 text-sm space-y-2">
                <li><Link to="/about" className="hover:text-blue-600">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-blue-600">Contact</Link></li>
                <li><Link to="/login" className="hover:text-blue-600">Login</Link></li>
                <li><Link to="/register" className="hover:text-blue-600">Register</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Working Hours</h3>
              <p className="text-gray-600 text-sm">Mon-Fri: 8:00 AM - 5:00 PM</p>
              <p className="text-gray-600 text-sm">Sat: 9:00 AM - 1:00 PM</p>
              <p className="text-gray-600 text-sm mt-2">Sunday: Closed</p>
            </div>
          </div>
          <div className="border-t mt-6 pt-4 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Nairobi CBD Bank. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;