import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const AdminReports = () => {
  const [customerReport, setCustomerReport] = useState(null);
  const [transactionReport, setTransactionReport] = useState(null);
  const [loanReport, setLoanReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const [customers, transactions, loans] = await Promise.all([
        fetch('http://localhost:5000/api/reports/customers', { credentials: 'include' }).then(r => r.json()),
        fetch('http://localhost:5000/api/reports/transactions?days=30', { credentials: 'include' }).then(r => r.json()),
        fetch('http://localhost:5000/api/reports/loans', { credentials: 'include' }).then(r => r.json()),
      ]);

      setCustomerReport(customers);
      setTransactionReport(transactions);
      setLoanReport(loans);
    } catch (error) {
      toast.error('Failed to fetch reports');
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
      <h1 className="text-2xl font-bold mb-6">Reports</h1>

      {/* Customer Report */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-4">Customer Report</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Total Customers</p>
            <p className="text-2xl font-bold">{customerReport?.total_customers || 0}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">With Accounts</p>
            <p className="text-2xl font-bold">{customerReport?.customers_with_accounts || 0}</p>
          </div>
        </div>
      </div>

      {/* Transaction Report */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-4">Transaction Report (Last 30 Days)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Total Transactions</p>
            <p className="text-2xl font-bold">{transactionReport?.total_transactions || 0}</p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Total Volume</p>
            <p className="text-2xl font-bold">${transactionReport?.total_volume?.toFixed(2) || '0.00'}</p>
          </div>
        </div>
      </div>

      {/* Loan Report */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Loan Report</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Total Loans</p>
            <p className="text-2xl font-bold">{loanReport?.total_loans || 0}</p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Pending</p>
            <p className="text-2xl font-bold">{loanReport?.pending || 0}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Approved</p>
            <p className="text-2xl font-bold">{loanReport?.approved || 0}</p>
          </div>
          <div className="bg-red-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Rejected</p>
            <p className="text-2xl font-bold">{loanReport?.rejected || 0}</p>
          </div>
        </div>
        <div className="mt-4 bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Total Loan Amount</p>
          <p className="text-2xl font-bold">${loanReport?.total_amount?.toFixed(2) || '0.00'}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;