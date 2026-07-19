import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaArrowRight, FaExchangeAlt } from 'react-icons/fa';

const CustomerTransfer = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [customerAccount, setCustomerAccount] = useState(null);
  const [allAccounts, setAllAccounts] = useState([]);
  const [formData, setFormData] = useState({
    from_account: '',
    to_account: '',
    amount: '',
    description: '',
  });
  const [customerId, setCustomerId] = useState(null);

  useEffect(() => {
    fetchCustomerAndAccounts();
  }, []);

  const fetchCustomerAndAccounts = async () => {
    try {
      // First, get current user info
      const userResponse = await fetch('http://localhost:5000/api/auth/me', {
        credentials: 'include',
      });
      const userData = await userResponse.json();

      // Then get all customers to find the current customer
      const customersResponse = await fetch('http://localhost:5000/api/customers/', {
        credentials: 'include',
      });
      const customersData = await customersResponse.json();
      
      // Find the customer matching the current user
      const currentCustomer = customersData.find(c => c.user_id === userData.id);
      
      if (currentCustomer) {
        setCustomerId(currentCustomer.id);
        
        // Get all accounts
        const accountsResponse = await fetch('http://localhost:5000/api/accounts/', {
          credentials: 'include',
        });
        const allAccountsData = await accountsResponse.json();
        
        // Find the customer's account (should be only one)
        const customerAccountData = allAccountsData.find(
          acc => acc.customer_id === currentCustomer.id && acc.status === 'active'
        );
        
        setAllAccounts(allAccountsData.filter(acc => acc.status === 'active'));
        
        if (customerAccountData) {
          setCustomerAccount(customerAccountData);
          // Auto-select the customer's account as "from_account"
          setFormData(prev => ({
            ...prev,
            from_account: customerAccountData.id.toString()
          }));
        } else {
          toast.error('You don\'t have any active accounts');
        }
      } else {
        toast.error('Customer record not found');
      }
    } catch (error) {
      toast.error('Failed to fetch data');
      console.error('Error:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate: Check if amount is valid
    if (parseFloat(formData.amount) <= 0) {
      toast.error('Amount must be greater than 0');
      return;
    }

    // Validate: Check if amount exceeds balance
    if (customerAccount && parseFloat(formData.amount) > customerAccount.balance) {
      toast.error('Insufficient balance');
      return;
    }

    // Validate: To account is selected
    if (!formData.to_account) {
      toast.error('Please select a destination account');
      return;
    }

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
        toast.success('Transfer successful!');
        setTimeout(() => {
          navigate('/customer/transactions');
        }, 1000);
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

  // Get the selected account to exclude it from the "to" dropdown
  const selectedFromAccount = formData.from_account;

  // Get available "to" accounts (exclude customer's own account)
  const getAvailableToAccounts = () => {
    return allAccounts.filter(
      acc => acc.id !== parseInt(selectedFromAccount)
    );
  };

  // If customer has no account, show a message
  if (!customerAccount) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <FaExchangeAlt className="text-2xl text-blue-600" />
          <h1 className="text-2xl font-bold">Transfer Money</h1>
        </div>
        <div className="card text-center py-12">
          <div className="text-6xl mb-4">🏦</div>
          <h2 className="text-xl font-semibold mb-2">No Active Account</h2>
          <p className="text-gray-600 mb-4">
            You don't have any active accounts. Please contact our staff to open an account.
          </p>
          <button
            onClick={() => navigate('/customer/dashboard')}
            className="btn-primary"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-2 mb-6">
        <FaExchangeAlt className="text-2xl text-blue-600" />
        <h1 className="text-2xl font-bold">Transfer Money</h1>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* From Account - Auto-selected, read-only */}
          <div>
            <label className="block text-sm font-medium text-gray-700">From Account</label>
            <div className="input-field bg-gray-100 cursor-not-allowed flex items-center justify-between">
              <span>
                {customerAccount.account_number} - KSh {customerAccount.balance.toFixed(2)}
              </span>
              <span className="text-xs text-green-600 font-medium">Your Account</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Available Balance: KSh {customerAccount.balance.toFixed(2)}
            </p>
          </div>

          {/* To Account - Shows all other accounts */}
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
              {getAvailableToAccounts().map((account) => (
                <option key={account.id} value={account.id}>
                  {account.account_number} - KSh {account.balance.toFixed(2)}
                </option>
              ))}
            </select>
            {getAvailableToAccounts().length === 0 && (
              <p className="text-sm text-yellow-600 mt-1">
                ⚠️ No other accounts available to transfer to
              </p>
            )}
          </div>

          {/* Arrow indicator */}
          {formData.from_account && formData.to_account && (
            <div className="flex justify-center text-blue-600">
              <FaArrowRight className="text-2xl" />
            </div>
          )}

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Amount (KSh)</label>
            <input
              name="amount"
              type="number"
              step="0.01"
              min="0.01"
              required
              className="input-field"
              placeholder="0.00"
              value={formData.amount}
              onChange={handleChange}
            />
            {formData.amount && (
              <p className={`text-sm mt-1 ${
                parseFloat(formData.amount) > customerAccount.balance 
                  ? 'text-red-600' 
                  : 'text-green-600'
              }`}>
                {parseFloat(formData.amount) > customerAccount.balance 
                  ? '⚠️ Insufficient balance' 
                  : '✅ Sufficient balance'}
              </p>
            )}
          </div>

          {/* Description */}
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

          {/* Transfer Summary */}
          {formData.from_account && formData.to_account && formData.amount && (
            <div className="bg-gray-50 p-3 rounded-lg text-sm">
              <p className="font-medium text-gray-700">Transfer Summary</p>
              <div className="grid grid-cols-2 gap-2 mt-1">
                <span className="text-gray-500">From:</span>
                <span className="font-medium">
                  {customerAccount.account_number}
                </span>
                <span className="text-gray-500">To:</span>
                <span className="font-medium">
                  {allAccounts.find(a => a.id === parseInt(formData.to_account))?.account_number}
                </span>
                <span className="text-gray-500">Amount:</span>
                <span className="font-medium text-blue-600">
                  KSh {parseFloat(formData.amount).toFixed(2)}
                </span>
                <span className="text-gray-500">Your Balance After:</span>
                <span className={`font-medium ${
                  customerAccount.balance - parseFloat(formData.amount) < 0 
                    ? 'text-red-600' 
                    : 'text-green-600'
                }`}>
                  KSh {(customerAccount.balance - parseFloat(formData.amount)).toFixed(2)}
                </span>
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <button
              type="button"
              onClick={() => navigate('/customer/dashboard')}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={loading || !formData.to_account || !formData.amount}
              className="btn-primary"
            >
              {loading ? 'Processing...' : 'Transfer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomerTransfer;