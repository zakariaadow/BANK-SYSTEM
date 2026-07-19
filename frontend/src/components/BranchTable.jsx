const BranchTable = ({ branches, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-2">ID</th>
            <th className="text-left py-2">Branch Name</th>
            <th className="text-left py-2">Location</th>
            <th className="text-left py-2">Phone</th>
            <th className="text-left py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {branches.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center py-4 text-gray-500">
                No branches found
              </td>
            </tr>
          ) : (
            branches.map((branch) => (
              <tr key={branch.id} className="border-b hover:bg-gray-50">
                <td className="py-2">{branch.id}</td>
                <td className="py-2 font-semibold">{branch.branch_name}</td>
                <td className="py-2">{branch.location}</td>
                <td className="py-2">{branch.phone}</td>
                <td className="py-2">
                  <button
                    onClick={() => onDelete(branch.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BranchTable;