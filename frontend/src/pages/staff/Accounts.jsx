import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const StaffAccounts = () => {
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
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Accounts</h1>
        <Link to="/staff/accounts/add" className="btn-primary">
          + Open Account
        </Link>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Account Number</th>
              <th className="text-left py-2">Customer ID</th>
              <th className="text-left py-2">Type</th>
              <th className="text-left py-2">Balance</th>
              <th className="text-left py-2">Status</th>
              <th className="text-left py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((account) => (
              <tr key={account.id} className="border-b hover:bg-gray-50">
                <td className="py-2">{account.account_number}</td>
                <td className="py-2">{account.customer_id}</td>
                <td className="py-2 capitalize">{account.account_type}</td>
                <td className="py-2">${account.balance.toFixed(2)}</td>
                <td className="py-2">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    account.status === 'active' ? 'bg-green-100 text-green-800' :
                    account.status === 'frozen' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {account.status}
                  </span>
                </td>
                <td className="py-2">
                  <Link to={`/staff/deposit?account=${account.id}`} className="text-green-600 hover:text-green-800 mr-2">
                    Deposit
                  </Link>
                  <Link to={`/staff/withdraw?account=${account.id}`} className="text-red-600 hover:text-red-800">
                    Withdraw
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StaffAccounts;