import React, { useEffect, useState } from 'react';
import { FaWallet, FaExchangeAlt, FaHandshake } from 'react-icons/fa';
import DashboardCard from '../../components/DashboardCard';

const CustomerDashboard = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/accounts/', {
        credentials: 'include',
      });
      const data = await response.json();
      setAccounts(data);
    } catch (error) {
      console.error('Error fetching accounts:', error);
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

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  const cards = [
    { title: 'Total Balance', value: `$${totalBalance.toFixed(2)}`, icon: FaWallet, color: 'bg-blue-500' },
    { title: 'Accounts', value: accounts.length, icon: FaExchangeAlt, color: 'bg-green-500' },
    { title: 'Active Loans', value: 0, icon: FaHandshake, color: 'bg-purple-500' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {cards.map((card, index) => (
          <DashboardCard key={index} {...card} />
        ))}
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">My Accounts</h2>
        {accounts.length === 0 ? (
          <p className="text-gray-500">No accounts found</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {accounts.map((account) => (
              <div key={account.id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                <p className="font-semibold">{account.account_number}</p>
                <p className="text-sm text-gray-600 capitalize">{account.account_type}</p>
                <p className="text-xl font-bold text-blue-600">${account.balance.toFixed(2)}</p>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  account.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {account.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerDashboard;