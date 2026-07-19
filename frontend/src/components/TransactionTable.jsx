const TransactionTable = ({ transactions }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-2">ID</th>
            <th className="text-left py-2">Account ID</th>
            <th className="text-left py-2">Type</th>
            <th className="text-left py-2">Amount</th>
            <th className="text-left py-2">Description</th>
            <th className="text-left py-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center py-4 text-gray-500">
                No transactions found
              </td>
            </tr>
          ) : (
            transactions.map((tx) => (
              <tr key={tx.id} className="border-b hover:bg-gray-50">
                <td className="py-2">{tx.id}</td>
                <td className="py-2">{tx.account_id}</td>
                <td className="py-2">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    tx.transaction_type === 'deposit' ? 'bg-green-100 text-green-800' :
                    tx.transaction_type === 'withdraw' ? 'bg-red-100 text-red-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {tx.transaction_type}
                  </span>
                </td>
                <td className="py-2">${tx.amount?.toFixed(2) || '0.00'}</td>
                <td className="py-2">{tx.description}</td>
                <td className="py-2">{new Date(tx.created_at).toLocaleDateString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;