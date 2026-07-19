import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  FaHome, FaUsers, FaUserFriends, FaWallet, 
  FaExchangeAlt, FaHandshake, FaBuilding, 
  FaChartBar, FaUser, FaCog, FaSignOutAlt,
  FaBars, FaTimes
} from 'react-icons/fa';
import toast from 'react-hot-toast';

const AdminLayout = () => {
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
    { path: '/admin/dashboard', icon: FaHome, label: 'Dashboard' },
    { path: '/admin/users', icon: FaUsers, label: 'Users' },
    { path: '/admin/customers', icon: FaUserFriends, label: 'Customers' },
    { path: '/admin/accounts', icon: FaWallet, label: 'Accounts' },
    { path: '/admin/transactions', icon: FaExchangeAlt, label: 'Transactions' },
    { path: '/admin/loans', icon: FaHandshake, label: 'Loans' },
    { path: '/admin/branches', icon: FaBuilding, label: 'Branches' },
    { path: '/admin/reports', icon: FaChartBar, label: 'Reports' },
    { path: '/admin/profile', icon: FaUser, label: 'Profile' },
    { path: '/admin/settings', icon: FaCog, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-900 text-white transition-all duration-300 fixed h-full z-10 flex flex-col`}>
        <div className="p-4 flex justify-between items-center border-b border-gray-700">
          <div className={`${sidebarOpen ? 'block' : 'hidden'}`}>
            <h1 className="text-xl font-bold">🏦 Admin</h1>
            {user && <p className="text-xs text-gray-400">{user.username}</p>}
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-white hover:text-gray-300">
            {sidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-4 py-3 hover:bg-gray-800 transition-colors ${
                sidebarOpen ? 'justify-start' : 'justify-center'
              }`}
            >
              <item.icon className="text-xl" />
              <span className={`${sidebarOpen ? 'ml-3' : 'hidden'}`}>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className={`flex items-center text-red-400 hover:text-red-300 transition-colors w-full ${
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
              Admin Panel
            </h2>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {user?.username || 'Admin'}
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

export default AdminLayout;