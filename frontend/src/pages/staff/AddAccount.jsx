import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';

const StaffAddAccount = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({
    customer_id: new URLSearchParams(location.search).get('customer') || '',
    account_type: 'savings',
    balance: 0,
  });

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/customers/', {
        credentials: 'include',
      });
      const data = await response.json();
      setCustomers(data);
    } catch (error) {
      toast.error('Failed to fetch customers');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/accounts/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          balance: parseFloat(formData.balance),
        }),
        credentials: 'include',
      });

      if (response.ok) {
        toast.success('Account opened successfully');
        navigate('/staff/accounts');
      } else {
        const data = await response.json();
        toast.error(data.error || 'Failed to open account');
      }
    } catch (error) {
      toast.error('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Open New Account</h1>
      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Customer</label>
            <select
              name="customer_id"
              required
              className="input-field"
              value={formData.customer_id}
              onChange={handleChange}
            >
              <option value="">Select Customer</option>
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.full_name} - {customer.national_id}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Account Type</label>
            <select
              name="account_type"
              className="input-field"
              value={formData.account_type}
              onChange={handleChange}
            >
              <option value="savings">Savings</option>
              <option value="checking">Checking</option>
              <option value="business">Business</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Initial Balance</label>
            <input
              name="balance"
              type="number"
              step="0.01"
              required
              className="input-field"
              value={formData.balance}
              onChange={handleChange}
            />
          </div>
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => navigate('/staff/accounts')}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Opening...' : 'Open Account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StaffAddAccount;