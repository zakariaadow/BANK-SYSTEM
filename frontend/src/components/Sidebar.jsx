import { Link } from 'react-router-dom';
import { 
  FaHome, FaUsers, FaUserFriends, FaWallet, 
  FaExchangeAlt, FaHandshake, FaBuilding, 
  FaChartBar, FaUser, FaCog, FaSignOutAlt,
  FaPlus, FaArrowUp, FaArrowDown
} from 'react-icons/fa';

const Sidebar = ({ role, onLogout }) => {
  const getMenuItems = () => {
    if (role === 'admin') {
      return [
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
    } else if (role === 'staff') {
      return [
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
    } else {
      return [
        { path: '/customer/dashboard', icon: FaHome, label: 'Dashboard' },
        { path: '/customer/my-account', icon: FaWallet, label: 'My Account' },
        { path: '/customer/transactions', icon: FaExchangeAlt, label: 'Transactions' },
        { path: '/customer/transfer', icon: FaExchangeAlt, label: 'Transfer' },
        { path: '/customer/loan-request', icon: FaHandshake, label: 'Loan Request' },
        { path: '/customer/profile', icon: FaUser, label: 'Profile' },
        { path: '/customer/settings', icon: FaCog, label: 'Settings' },
      ];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b">
        <h1 className="text-xl font-bold text-blue-600">
          {role === 'admin' ? '🏦 Admin' : role === 'staff' ? '👔 Staff' : '👤 Customer'}
        </h1>
      </div>
      <nav className="flex-1 overflow-y-auto">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="flex items-center px-4 py-3 hover:bg-gray-100 transition-colors"
          >
            <item.icon className="text-gray-600" />
            <span className="ml-3">{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t">
        <button
          onClick={onLogout}
          className="flex items-center text-red-600 hover:text-red-800 w-full"
        >
          <FaSignOutAlt />
          <span className="ml-3">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;