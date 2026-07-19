import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const CustomerTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [accountFilter, setAccountFilter] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const url = accountFilter 
        ? `http://localhost:5000/api/transactions/?account_id=${accountFilter}`
        : 'http://localhost:5000/api/transactions/';
      
      const response = await fetch(url, {
        credentials: 'include',
      });
      const data = await response.json();
      setTransactions(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error('Failed to fetch transactions');
      setTransactions([]);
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
      <h1 className="text-2xl font-bold mb-6">My Transactions</h1>

      <div className="card mb-6">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Filter by Account ID"
            className="input-field"
            value={accountFilter}
            onChange={(e) => setAccountFilter(e.target.value)}
          />
          <button onClick={fetchTransactions} className="btn-primary">
            Search
          </button>
          <button onClick={() => { setAccountFilter(''); fetchTransactions(); }} className="btn-secondary">
            Clear
          </button>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">ID</th>
              <th className="text-left py-2">Account ID</th>
              <th className="text-left py-2">Type</th>
              <th className="text-left py-2">Amount</th>
              <th className="text-left py-2">Description</th>
              <th className="text-left py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-4 text-gray-500">
                  No transactions found
                </td>
              </tr>
            ) : (
              transactions.map((tx) => (
                <tr key={tx.id} className="border-b hover:bg-gray-50">
                  <td className="py-2">{tx.id}</td>
                  <td className="py-2">{tx.account_id}</td>
                  <td className="py-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      tx.transaction_type === 'deposit' ? 'bg-green-100 text-green-800' :
                      tx.transaction_type === 'withdraw' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {tx.transaction_type}
                    </span>
                  </td>
                  <td className="py-2">${tx.amount?.toFixed(2) || '0.00'}</td>
                  <td className="py-2">{tx.description}</td>
                  <td className="py-2">{new Date(tx.created_at).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerTransactions;