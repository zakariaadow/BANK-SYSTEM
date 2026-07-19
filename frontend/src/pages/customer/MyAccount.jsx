import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const CustomerMyAccount = () => {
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
      toast.error('Failed to fetch accounts');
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

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Accounts</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {accounts.length === 0 ? (
          <div className="card col-span-2 text-center py-8">
            <p className="text-gray-500">No accounts found</p>
          </div>
        ) : (
          accounts.map((account) => (
            <div key={account.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500">Account Number</p>
                  <p className="font-mono font-semibold">{account.account_number}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  account.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {account.status}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-sm text-gray-500">Account Type</p>
                <p className="font-medium capitalize">{account.account_type}</p>
              </div>
              <div className="mt-4">
                <p className="text-sm text-gray-500">Balance</p>
                <p className="text-2xl font-bold text-blue-600">${account.balance.toFixed(2)}</p>
              </div>
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-gray-500">Opened</p>
                <p className="text-sm">{new Date(account.created_at).toLocaleDateString()}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CustomerMyAccount;