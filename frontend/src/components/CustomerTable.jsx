import { Link } from 'react-router-dom';

const CustomerTable = ({ customers, onDelete, role = 'admin' }) => {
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
            <th className="text-left py-2">ID</th>
            <th className="text-left py-2">Full Name</th>
            <th className="text-left py-2">National ID</th>
            <th className="text-left py-2">Phone</th>
            <th className="text-left py-2">Email</th>
            <th className="text-left py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center py-4 text-gray-500">
                No customers found
              </td>
            </tr>
          ) : (
            customers.map((customer) => (
              <tr key={customer.id} className="border-b hover:bg-gray-50">
                <td className="py-2">{customer.id}</td>
                <td className="py-2">{customer.full_name}</td>
                <td className="py-2">{customer.national_id}</td>
                <td className="py-2">{customer.phone}</td>
                <td className="py-2">{customer.email}</td>
                <td className="py-2">
                  <Link to={`${basePath}/customers/edit/${customer.id}`} className="text-blue-600 hover:text-blue-800 mr-3">
                    Edit
                  </Link>
                  {role !== 'customer' && (
                    <button
                      onClick={() => onDelete(customer.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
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

export default CustomerTable;