import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaUserFriends, FaWallet, FaExchangeAlt, FaHandshake, 
  FaArrowUp, FaArrowDown, FaUsers, FaBuilding,
  FaPlus, FaEye, FaClock, FaCheckCircle, FaTimesCircle
} from 'react-icons/fa';
import DashboardCard from '../../components/DashboardCard';
import TransactionTable from '../../components/TransactionTable';
import toast from 'react-hot-toast';

const StaffDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [recentCustomers, setRecentCustomers] = useState([]);
  const [pendingLoans, setPendingLoans] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch dashboard stats
      const statsResponse = await fetch('http://localhost:5000/api/dashboard/stats', {
        credentials: 'include',
      });
      const statsData = await statsResponse.json();
      setStats(statsData);
      setRecentTransactions(statsData.recent_transactions || []);

      // Fetch customers
      const customersResponse = await fetch('http://localhost:5000/api/customers/', {
        credentials: 'include',
      });
      const customersData = await customersResponse.json();
      setRecentCustomers(customersData.slice(0, 5));

      // Fetch pending loans
      const loansResponse = await fetch('http://localhost:5000/api/loans/', {
        credentials: 'include',
      });
      const loansData = await loansResponse.json();
      setPendingLoans(loansData.filter(loan => loan.status === 'pending').slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const cards = [
    { 
      title: 'Total Customers', 
      value: stats?.total_customers || 0, 
      icon: FaUserFriends, 
      color: 'bg-green-500',
      link: '/staff/customers'
    },
    { 
      title: 'Total Accounts', 
      value: stats?.total_accounts || 0, 
      icon: FaWallet, 
      color: 'bg-purple-500',
      link: '/staff/accounts'
    },
    { 
      title: 'Total Balance', 
      value: `$${stats?.total_balance?.toFixed(2) || '0.00'}`, 
      icon: FaExchangeAlt, 
      color: 'bg-yellow-500',
      link: '/staff/transactions'
    },
    { 
      title: 'Pending Loans', 
      value: stats?.pending_loans || 0, 
      icon: FaHandshake, 
      color: 'bg-orange-500',
      link: '/staff/loan-requests'
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">Staff Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening at Nairobi CBD Bank today.</p>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card, index) => (
          <Link to={card.link} key={index}>
            <DashboardCard {...card} />
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Link to="/staff/deposit" className="card hover:shadow-lg transition-shadow flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-full">
            <FaArrowUp className="text-green-600 text-xl" />
          </div>
          <div>
            <h3 className="font-semibold">Make Deposit</h3>
            <p className="text-sm text-gray-500">Add funds to account</p>
          </div>
        </Link>
        <Link to="/staff/withdraw" className="card hover:shadow-lg transition-shadow flex items-center gap-4">
          <div className="bg-red-100 p-3 rounded-full">
            <FaArrowDown className="text-red-600 text-xl" />
          </div>
          <div>
            <h3 className="font-semibold">Make Withdrawal</h3>
            <p className="text-sm text-gray-500">Withdraw funds from account</p>
          </div>
        </Link>
        <Link to="/staff/transfer" className="card hover:shadow-lg transition-shadow flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <FaExchangeAlt className="text-blue-600 text-xl" />
          </div>
          <div>
            <h3 className="font-semibold">Transfer Funds</h3>
            <p className="text-sm text-gray-500">Transfer between accounts</p>
          </div>
        </Link>
        <Link to="/staff/customers/add" className="card hover:shadow-lg transition-shadow flex items-center gap-4">
          <div className="bg-purple-100 p-3 rounded-full">
            <FaPlus className="text-purple-600 text-xl" />
          </div>
          <div>
            <h3 className="font-semibold">Add Customer</h3>
            <p className="text-sm text-gray-500">Register new customer</p>
          </div>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Transactions */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Recent Transactions</h2>
            <Link to="/staff/transactions" className="text-blue-600 hover:text-blue-800 text-sm">
              View All →
            </Link>
          </div>
          {recentTransactions.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No recent transactions</p>
          ) : (
            <div className="space-y-3">
              {recentTransactions.map((tx) => (
                <div key={tx.id} className="flex justify-between items-center border-b pb-3">
                  <div>
                    <p className="font-medium">{tx.description || tx.transaction_type}</p>
                    <p className="text-sm text-gray-500">
                      Account: {tx.account_id} • {new Date(tx.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${
                      tx.transaction_type === 'deposit' ? 'text-green-600' :
                      tx.transaction_type === 'withdraw' ? 'text-red-600' :
                      'text-blue-600'
                    }`}>
                      {tx.transaction_type === 'deposit' ? '+' : 
                       tx.transaction_type === 'withdraw' ? '-' : ''}
                      ${tx.amount?.toFixed(2) || '0.00'}
                    </p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      tx.transaction_type === 'deposit' ? 'bg-green-100 text-green-800' :
                      tx.transaction_type === 'withdraw' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {tx.transaction_type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pending Loans */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Pending Loan Requests</h2>
            <Link to="/staff/loan-requests" className="text-blue-600 hover:text-blue-800 text-sm">
              View All →
            </Link>
          </div>
          {pendingLoans.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No pending loan requests</p>
          ) : (
            <div className="space-y-3">
              {pendingLoans.map((loan) => (
                <div key={loan.id} className="flex justify-between items-center border-b pb-3">
                  <div>
                    <p className="font-medium">Customer #{loan.customer_id}</p>
                    <p className="text-sm text-gray-500">
                      Amount: ${loan.amount.toFixed(2)} • {loan.duration} months
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">
                      Pending
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Customers */}
      <div className="card mt-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Recent Customers</h2>
          <Link to="/staff/customers" className="text-blue-600 hover:text-blue-800 text-sm">
            View All →
          </Link>
        </div>
        {recentCustomers.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No customers registered yet</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentCustomers.map((customer) => (
              <div key={customer.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  {customer.full_name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium">{customer.full_name}</p>
                  <p className="text-sm text-gray-500">{customer.phone}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffDashboard;