import { Link } from 'react-router-dom';

const AccountTable = ({ accounts, onClose, role = 'admin' }) => {
  const getBasePath = () => {
    if (role === 'admin') return '/admin';
    if (role === 'staff') return '/staff';
    return '/customer';
  };

  const basePath = getBasePath();

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-2">Account Number</th>
            <th className="text-left py-2">Customer ID</th>
            <th className="text-left py-2">Type</th>
            <th className="text-left py-2">Balance</th>
            <th className="text-left py-2">Status</th>
            <th className="text-left py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {accounts.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center py-4 text-gray-500">
                No accounts found
              </td>
            </tr>
          ) : (
            accounts.map((account) => (
              <tr key={account.id} className="border-b hover:bg-gray-50">
                <td className="py-2 font-mono">{account.account_number}</td>
                <td className="py-2">{account.customer_id}</td>
                <td className="py-2 capitalize">{account.account_type}</td>
                <td className="py-2">${account.balance.toFixed(2)}</td>
                <td className="py-2">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    account.status === 'active' ? 'bg-green-100 text-green-800' :
                    account.status === 'frozen' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {account.status}
                  </span>
                </td>
                <td className="py-2">
                  {role !== 'customer' && (
                    <>
                      <Link to={`${basePath}/deposit?account=${account.id}`} className="text-green-600 hover:text-green-800 mr-2">
                        Deposit
                      </Link>
                      <Link to={`${basePath}/withdraw?account=${account.id}`} className="text-red-600 hover:text-red-800 mr-2">
                        Withdraw
                      </Link>
                      <button
                        onClick={() => onClose(account.id)}
                        className="text-gray-600 hover:text-gray-800"
                      >
                        Close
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

export default AccountTable;