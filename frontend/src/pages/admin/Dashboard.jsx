import { useEffect, useState } from 'react';
import { 
  FaUsers, FaUserFriends, FaWallet, 
  FaHandshake, FaBuilding, FaExchangeAlt 
} from 'react-icons/fa';
import DashboardCard from '../../components/DashboardCard';
import TransactionTable from '../../components/TransactionTable';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recentTransactions, setRecentTransactions] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/dashboard/stats', {
        credentials: 'include',
      });
      const data = await response.json();
      setStats(data);
      setRecentTransactions(data.recent_transactions || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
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
    { title: 'Total Users', value: stats?.total_users || 0, icon: FaUsers, color: 'bg-blue-500' },
    { title: 'Total Customers', value: stats?.total_customers || 0, icon: FaUserFriends, color: 'bg-green-500' },
    { title: 'Total Accounts', value: stats?.total_accounts || 0, icon: FaWallet, color: 'bg-purple-500' },
    { title: 'Total Balance', value: `$${stats?.total_balance?.toFixed(2) || '0.00'}`, icon: FaExchangeAlt, color: 'bg-yellow-500' },
    { title: 'Total Loans', value: stats?.total_loans || 0, icon: FaHandshake, color: 'bg-red-500' },
    { title: 'Pending Loans', value: stats?.pending_loans || 0, icon: FaBuilding, color: 'bg-orange-500' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {cards.map((card, index) => (
          <DashboardCard key={index} {...card} />
        ))}
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
        <TransactionTable transactions={recentTransactions} />
      </div>
    </div>
  );
};

export default AdminDashboard;