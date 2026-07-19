import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import AccountTable from '../../components/AccountTable';

const AdminAccounts = () => {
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

  const handleClose = async (id) => {
    if (!confirm('Are you sure you want to close this account?')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/accounts/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (response.ok) {
        toast.success('Account closed successfully');
        fetchAccounts();
      } else {
        toast.error('Failed to close account');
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
        <h1 className="text-2xl font-bold">Accounts</h1>
        <Link to="/admin/accounts/add" className="btn-primary">
          + Open Account
        </Link>
      </div>

      <div className="card">
        <AccountTable accounts={accounts} onClose={handleClose} role="admin" />
      </div>
    </div>
  );
};

export default AdminAccounts;