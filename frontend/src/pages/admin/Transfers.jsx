import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const AdminTransfers = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [accounts, setAccounts] = useState([]);
  const [formData, setFormData] = useState({
    from_account: '',
    to_account: '',
    amount: '',
    description: '',
  });

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/accounts/', {
        credentials: 'include',
      });
      const data = await response.json();
      setAccounts(data.filter(acc => acc.status === 'active'));
    } catch (error) {
      toast.error('Failed to fetch accounts');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/transactions/transfer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from_account: parseInt(formData.from_account),
          to_account: parseInt(formData.to_account),
          amount: parseFloat(formData.amount),
          description: formData.description || 'Transfer',
        }),
        credentials: 'include',
      });

      if (response.ok) {
        toast.success('Transfer successful');
        navigate('/admin/transactions');
      } else {
        const data = await response.json();
        toast.error(data.error || 'Transfer failed');
      }
    } catch (error) {
      toast.error('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Transfer Money</h1>
      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">From Account</label>
            <select
              name="from_account"
              required
              className="input-field"
              value={formData.from_account}
              onChange={handleChange}
            >
              <option value="">Select Account</option>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.account_number} - ${account.balance.toFixed(2)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">To Account</label>
            <select
              name="to_account"
              required
              className="input-field"
              value={formData.to_account}
              onChange={handleChange}
            >
              <option value="">Select Account</option>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.account_number} - ${account.balance.toFixed(2)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Amount</label>
            <input
              name="amount"
              type="number"
              step="0.01"
              required
              className="input-field"
              placeholder="0.00"
              value={formData.amount}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <input
              name="description"
              type="text"
              className="input-field"
              placeholder="Transfer description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => navigate('/admin/transactions')}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Processing...' : 'Transfer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminTransfers;