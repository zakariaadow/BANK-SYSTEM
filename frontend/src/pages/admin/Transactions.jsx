import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import TransactionTable from '../../components/TransactionTable';

const AdminTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const url = filter 
        ? `http://localhost:5000/api/transactions/?account_id=${filter}`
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
      <h1 className="text-2xl font-bold mb-6">All Transactions</h1>

      <div className="card mb-6">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Filter by Account ID"
            className="input-field"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <button onClick={fetchTransactions} className="btn-primary">
            Search
          </button>
          <button onClick={() => { setFilter(''); fetchTransactions(); }} className="btn-secondary">
            Clear
          </button>
        </div>
      </div>

      <div className="card">
        <TransactionTable transactions={transactions} />
      </div>
    </div>
  );
};

export default AdminTransactions;