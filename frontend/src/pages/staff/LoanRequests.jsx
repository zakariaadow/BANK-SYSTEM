import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const LoanRequests = () => {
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

  const pendingLoans = loans.filter(loan => loan.status === 'pending');

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Loan Requests</h1>

      <div className="card overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">ID</th>
              <th className="text-left py-2">Customer ID</th>
              <th className="text-left py-2">Amount</th>
              <th className="text-left py-2">Interest Rate</th>
              <th className="text-left py-2">Duration (months)</th>
              <th className="text-left py-2">Status</th>
              <th className="text-left py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pendingLoans.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-4 text-gray-500">
                  No pending loan requests
                </td>
              </tr>
            ) : (
              pendingLoans.map((loan) => (
                <tr key={loan.id} className="border-b hover:bg-gray-50">
                  <td className="py-2">{loan.id}</td>
                  <td className="py-2">{loan.customer_id}</td>
                  <td className="py-2">${loan.amount.toFixed(2)}</td>
                  <td className="py-2">{loan.interest_rate}%</td>
                  <td className="py-2">{loan.duration}</td>
                  <td className="py-2">
                    <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">
                      {loan.status}
                    </span>
                  </td>
                  <td className="py-2">
                    <button
                      onClick={() => handleApprove(loan.id)}
                      className="text-green-600 hover:text-green-800 mr-3"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(loan.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LoanRequests;