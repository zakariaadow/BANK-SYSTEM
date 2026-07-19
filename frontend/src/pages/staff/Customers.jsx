import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaTimes } from 'react-icons/fa';

const StaffCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [formData, setFormData] = useState({
    account_number: '',
    account_type: 'savings',
    balance: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch customers and accounts in parallel
      const [customersRes, accountsRes] = await Promise.all([
        fetch('http://localhost:5000/api/customers/', {
          credentials: 'include',
        }),
        fetch('http://localhost:5000/api/accounts/', {
          credentials: 'include',
        }),
      ]);

      const customersData = await customersRes.json();
      const accountsData = await accountsRes.json();

      // Get customer IDs that have accounts
      const customerIdsWithAccounts = new Set(
        accountsData.map(acc => acc.customer_id)
      );

      // Add has_account property to each customer
      const customersWithAccountStatus = customersData.map(customer => ({
        ...customer,
        has_account: customerIdsWithAccounts.has(customer.id)
      }));

      setCustomers(customersWithAccountStatus);
      setAccounts(accountsData);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  // Handle Open Account - opens modal
  const handleOpenAccountClick = (customer) => {
    setSelectedCustomer(customer);
    setFormData({
      account_number: '',
      account_type: 'savings',
      balance: '',
    });
    setShowModal(true);
  };

  // Handle form field changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.account_number.trim()) {
      toast.error('Please enter an account number');
      return;
    }
    if (!formData.balance || parseFloat(formData.balance) < 0) {
      toast.error('Please enter a valid balance');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/api/accounts/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customer_id: selectedCustomer.id,
          account_number: formData.account_number.trim(),
          account_type: formData.account_type,
          balance: parseFloat(formData.balance),
        }),
        credentials: 'include',
      });

      if (response.ok) {
        toast.success(`Account ${formData.account_number} created for ${selectedCustomer.full_name}`);
        setShowModal(false);
        // Refresh data to update the account status
        await fetchData();
      } else {
        const data = await response.json();
        toast.error(data.error || 'Failed to open account');
      }
    } catch (error) {
      toast.error('Network error');
    } finally {
      setSubmitting(false);
    }
  };

  // Handle Delete Customer
  const handleDeleteCustomer = async (customerId, customerName) => {
    if (!confirm(`Are you sure you want to delete customer "${customerName}"?`)) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/customers/${customerId}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (response.ok) {
        toast.success(`Customer ${customerName} deleted successfully`);
        await fetchData();
      } else {
        const data = await response.json();
        toast.error(data.error || 'Failed to delete customer');
      }
    } catch (error) {
      toast.error('Network error');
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
        <div>
          <h1 className="text-2xl font-bold">Customers</h1>
          <p className="text-sm text-gray-500">Total: {customers.length} customers</p>
        </div>
        <Link to="/staff/customers/add" className="btn-primary">
          + Add Customer
        </Link>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">ID</th>
              <th className="text-left py-2">Full Name</th>
              <th className="text-left py-2">National ID</th>
              <th className="text-left py-2">Phone</th>
              <th className="text-left py-2">Email</th>
              <th className="text-left py-2">Account Status</th>
              <th className="text-left py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id} className="border-b hover:bg-gray-50">
                <td className="py-2">{customer.id}</td>
                <td className="py-2 font-medium">{customer.full_name}</td>
                <td className="py-2">{customer.national_id}</td>
                <td className="py-2">{customer.phone}</td>
                <td className="py-2">{customer.email || '—'}</td>
                <td className="py-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    customer.has_account 
                      ? 'bg-green-100 text-green-800 border border-green-200' 
                      : 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                  }`}>
                    {customer.has_account ? '✅ Active' : '⏳ No Account'}
                  </span>
                </td>
                <td className="py-2">
                  <div className="flex flex-wrap gap-1">
                    {/* Edit Button */}
                    <Link 
                      to={`/staff/customers/edit/${customer.id}`} 
                      className="text-blue-600 hover:text-blue-800 text-sm px-2 py-1 border border-blue-200 rounded hover:bg-blue-50"
                    >
                      Edit
                    </Link>

                    {/* Open Account Button */}
                    <button
                      onClick={() => handleOpenAccountClick(customer)}
                      className={`text-sm px-2 py-1 border rounded ${
                        customer.has_account 
                          ? 'text-gray-400 border-gray-200 cursor-not-allowed' 
                          : 'text-green-600 border-green-200 hover:bg-green-50'
                      }`}
                      disabled={customer.has_account}
                      title={customer.has_account ? 'Account already exists' : 'Create new account'}
                    >
                      Open Account
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={() => handleDeleteCustomer(customer.id, customer.full_name)}
                      className="text-red-600 hover:text-red-800 text-sm px-2 py-1 border border-red-200 rounded hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal - Open Account Form */}
      {showModal && selectedCustomer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-bold">
                Open Account for {selectedCustomer.full_name}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Customer Info (Read-only) */}
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm text-gray-500">Customer</p>
                <p className="font-medium">{selectedCustomer.full_name}</p>
                <p className="text-sm text-gray-500">ID: {selectedCustomer.id}</p>
              </div>

              {/* Account Number - MANUAL INPUT */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Account Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="account_number"
                  placeholder="e.g. ACC1234567890"
                  className="input-field"
                  value={formData.account_number}
                  onChange={handleChange}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Enter a unique account number</p>
              </div>

              {/* Account Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Account Type <span className="text-red-500">*</span>
                </label>
                <select
                  name="account_type"
                  className="input-field"
                  value={formData.account_type}
                  onChange={handleChange}
                  required
                >
                  <option value="savings">Savings</option>
                  <option value="checking">Checking</option>
                  <option value="business">Business</option>
                </select>
              </div>

              {/* Balance - MANUAL INPUT */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Initial Balance (KSh) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="balance"
                  step="100"
                  min="0"
                  placeholder="Enter amount"
                  className="input-field"
                  value={formData.balance}
                  onChange={handleChange}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Minimum: 0</p>
              </div>

              {/* Buttons */}
              <div className="flex justify-end space-x-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary"
                >
                  {submitting ? 'Creating...' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffCustomers;