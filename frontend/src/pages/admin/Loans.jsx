import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import LoanTable from '../../components/LoanTable';

const AdminLoans = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/loans/', {
        credentials: 'include',
      });
      const data = await response.json();
      setLoans(data);
    } catch (error) {
      toast.error('Failed to fetch loans');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/loans/${id}/approve`, {
        method: 'PUT',
        credentials: 'include',
      });

      if (response.ok) {
        toast.success('Loan approved');
        fetchLoans();
      } else {
        toast.error('Failed to approve loan');
      }
    } catch (error) {
      toast.error('Network error');
    }
  };

  const handleReject = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/loans/${id}/reject`, {
        method: 'PUT',
        credentials: 'include',
      });

      if (response.ok) {
        toast.success('Loan rejected');
        fetchLoans();
      } else {
        toast.error('Failed to reject loan');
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
      <h1 className="text-2xl font-bold mb-6">Loans</h1>
      <div className="card">
        <LoanTable loans={loans} onApprove={handleApprove} onReject={handleReject} role="admin" />
      </div>
    </div>
  );
};

export default AdminLoans;