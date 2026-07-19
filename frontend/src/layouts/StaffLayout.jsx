import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  FaHome, FaUserFriends, FaWallet, 
  FaExchangeAlt, FaHandshake, 
  FaUser, FaCog, FaSignOutAlt,
  FaBars, FaTimes, FaArrowUp, FaArrowDown
} from 'react-icons/fa';
import toast from 'react-hot-toast';

const StaffLayout = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/me', {
        credentials: 'include',
      });
      if (response.ok) {
        const data = await response.json();
        setUser(data);
      }
    } catch (error) {
      console.error('Failed to fetch user:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:5000/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  const menuItems = [
    { path: '/staff/dashboard', icon: FaHome, label: 'Dashboard' },
    { path: '/staff/customers', icon: FaUserFriends, label: 'Customers' },
    { path: '/staff/accounts', icon: FaWallet, label: 'Accounts' },
    { path: '/staff/deposit', icon: FaArrowUp, label: 'Deposit' },
    { path: '/staff/withdraw', icon: FaArrowDown, label: 'Withdraw' },
    { path: '/staff/transfer', icon: FaExchangeAlt, label: 'Transfer' },
    { path: '/staff/transactions', icon: FaExchangeAlt, label: 'Transactions' },
    { path: '/staff/loan-requests', icon: FaHandshake, label: 'Loan Requests' },
    { path: '/staff/profile', icon: FaUser, label: 'Profile' },
    { path: '/staff/settings', icon: FaCog, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-blue-900 text-white transition-all duration-300 fixed h-full z-10 flex flex-col`}>
        <div className="p-4 flex justify-between items-center border-b border-blue-800">
          <div className={`${sidebarOpen ? 'block' : 'hidden'}`}>
            <h1 className="text-xl font-bold">👔 Staff</h1>
            {user && <p className="text-xs text-blue-300">{user.username}</p>}
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-white hover:text-blue-200">
            {sidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-4 py-3 hover:bg-blue-800 transition-colors ${
                sidebarOpen ? 'justify-start' : 'justify-center'
              }`}
            >
              <item.icon className="text-xl" />
              <span className={`${sidebarOpen ? 'ml-3' : 'hidden'}`}>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-blue-800">
          <button
            onClick={handleLogout}
            className={`flex items-center text-red-300 hover:text-red-200 transition-colors w-full ${
              sidebarOpen ? 'justify-start' : 'justify-center'
            }`}
          >
            <FaSignOutAlt className="text-xl" />
            <span className={`${sidebarOpen ? 'ml-3' : 'hidden'}`}>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`${sidebarOpen ? 'ml-64' : 'ml-20'} flex-1 transition-all duration-300`}>
        {/* Top Bar */}
        <div className="bg-white shadow-sm p-4 sticky top-0 z-10">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">
              Staff Panel
            </h2>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {user?.username || 'Staff'}
              </span>
            </div>
          </div>
        </div>
        
        {/* Page Content */}
        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default StaffLayout;