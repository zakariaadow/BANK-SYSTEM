import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const CustomerLoanRequest = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [customerId, setCustomerId] = useState(null);
  const [formData, setFormData] = useState({
    amount: '',
    interest_rate: '5.5',
    duration: '12',
  });

  useEffect(() => {
    fetchCustomerId();
  }, []);

  const fetchCustomerId = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/me', {
        credentials: 'include',
      });
      const data = await response.json();
      // Fetch customer data to get the customer ID
      const customersResponse = await fetch('http://localhost:5000/api/customers/', {
        credentials: 'include',
      });
      const customers = await customersResponse.json();
      const customer = customers.find(c => c.user_id === data.id);
      if (customer) {
        setCustomerId(customer.id);
      }
    } catch (error) {
      toast.error('Failed to fetch customer information');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerId) {
      toast.error('Customer information not found');
      return;
    }
    
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/loans/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customer_id: customerId,
          amount: parseFloat(formData.amount),
          interest_rate: parseFloat(formData.interest_rate),
          duration: parseInt(formData.duration),
        }),
        credentials: 'include',
      });

      if (response.ok) {
        toast.success('Loan request submitted successfully');
        navigate('/customer/dashboard');
      } else {
        const data = await response.json();
        toast.error(data.error || 'Loan request failed');
      }
    } catch (error) {
      toast.error('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Request a Loan</h1>
      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Loan Amount ($)</label>
            <input
              name="amount"
              type="number"
              step="100"
              required
              className="input-field"
              placeholder="5000"
              value={formData.amount}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Interest Rate (%)</label>
            <input
              name="interest_rate"
              type="number"
              step="0.1"
              required
              className="input-field"
              value={formData.interest_rate}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Duration (months)</label>
            <input
              name="duration"
              type="number"
              required
              className="input-field"
              value={formData.duration}
              onChange={handleChange}
            />
          </div>
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => navigate('/customer/dashboard')}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomerLoanRequest;