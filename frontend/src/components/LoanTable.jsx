const LoanTable = ({ loans, onApprove, onReject, role = 'admin' }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-2">ID</th>
            <th className="text-left py-2">Customer ID</th>
            <th className="text-left py-2">Amount</th>
            <th className="text-left py-2">Interest Rate</th>
            <th className="text-left py-2">Duration</th>
            <th className="text-left py-2">Status</th>
            <th className="text-left py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {loans.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center py-4 text-gray-500">
                No loans found
              </td>
            </tr>
          ) : (
            loans.map((loan) => (
              <tr key={loan.id} className="border-b hover:bg-gray-50">
                <td className="py-2">{loan.id}</td>
                <td className="py-2">{loan.customer_id}</td>
                <td className="py-2">${loan.amount.toFixed(2)}</td>
                <td className="py-2">{loan.interest_rate}%</td>
                <td className="py-2">{loan.duration} months</td>
                <td className="py-2">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    loan.status === 'approved' ? 'bg-green-100 text-green-800' :
                    loan.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    loan.status === 'rejected' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {loan.status}
                  </span>
                </td>
                <td className="py-2">
                  {loan.status === 'pending' && role !== 'customer' && (
                    <>
                      <button
                        onClick={() => onApprove(loan.id)}
                        className="text-green-600 hover:text-green-800 mr-3"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => onReject(loan.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LoanTable;