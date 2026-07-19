import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';
import StaffLayout from './layouts/StaffLayout';
import CustomerLayout from './layouts/CustomerLayout';

// Public Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AddUser from './pages/admin/AddUser';
import EditUser from './pages/admin/EditUser';
import AdminCustomers from './pages/admin/Customers';
import AddCustomer from './pages/admin/AddCustomer';
import EditCustomer from './pages/admin/EditCustomer';
import AdminAccounts from './pages/admin/Accounts';
import AddAccount from './pages/admin/AddAccount';
import EditAccount from './pages/admin/EditAccount';
import AdminTransactions from './pages/admin/Transactions';
import AdminDeposits from './pages/admin/Deposits';
import AdminWithdrawals from './pages/admin/Withdrawals';
import AdminTransfers from './pages/admin/Transfers';
import AdminLoans from './pages/admin/Loans';
import AdminBranches from './pages/admin/Branches';
import AdminReports from './pages/admin/Reports';
import AdminProfile from './pages/admin/Profile';
import AdminSettings from './pages/admin/Settings';

// Staff Pages
import StaffDashboard from './pages/staff/Dashboard';
import StaffCustomers from './pages/staff/Customers';
import StaffAddCustomer from './pages/staff/AddCustomer';
import StaffEditCustomer from './pages/staff/EditCustomer';
import StaffAccounts from './pages/staff/Accounts';
import StaffAddAccount from './pages/staff/AddAccount';
import StaffDeposit from './pages/staff/Deposit';
import StaffWithdraw from './pages/staff/Withdraw';
import StaffTransfer from './pages/staff/Transfer';
import StaffTransactions from './pages/staff/Transactions';
import StaffLoanRequests from './pages/staff/LoanRequests';
import StaffProfile from './pages/staff/Profile';
import StaffSettings from './pages/staff/Settings';

// Customer Pages
import CustomerDashboard from './pages/customer/Dashboard';
import CustomerMyAccount from './pages/customer/MyAccount';
import CustomerTransactions from './pages/customer/Transactions';
import CustomerTransfer from './pages/customer/Transfer';
import CustomerLoanRequest from './pages/customer/LoanRequest';
import CustomerProfile from './pages/customer/Profile';
import CustomerSettings from './pages/customer/Settings';

function App() {
  return (
    <>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            style: {
              background: '#22c55e',
            },
          },
          error: {
            duration: 4000,
            style: {
              background: '#ef4444',
            },
          },
        }}
      />
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="users/add" element={<AddUser />} />
            <Route path="users/edit/:id" element={<EditUser />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="customers/add" element={<AddCustomer />} />
            <Route path="customers/edit/:id" element={<EditCustomer />} />
            <Route path="accounts" element={<AdminAccounts />} />
            <Route path="accounts/add" element={<AddAccount />} />
            <Route path="accounts/edit/:id" element={<EditAccount />} />
            <Route path="transactions" element={<AdminTransactions />} />
            <Route path="deposits" element={<AdminDeposits />} />
            <Route path="withdrawals" element={<AdminWithdrawals />} />
            <Route path="transfers" element={<AdminTransfers />} />
            <Route path="loans" element={<AdminLoans />} />
            <Route path="branches" element={<AdminBranches />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="profile" element={<AdminProfile />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          {/* Staff Routes */}
          <Route path="/staff" element={
            <ProtectedRoute allowedRoles={['admin', 'staff']}>
              <StaffLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/staff/dashboard" replace />} />
            <Route path="dashboard" element={<StaffDashboard />} />
            <Route path="customers" element={<StaffCustomers />} />
            <Route path="customers/add" element={<StaffAddCustomer />} />
            <Route path="customers/edit/:id" element={<StaffEditCustomer />} />
            <Route path="accounts" element={<StaffAccounts />} />
            <Route path="accounts/add" element={<StaffAddAccount />} />
            <Route path="deposit" element={<StaffDeposit />} />
            <Route path="withdraw" element={<StaffWithdraw />} />
            <Route path="transfer" element={<StaffTransfer />} />
            <Route path="transactions" element={<StaffTransactions />} />
            <Route path="loan-requests" element={<StaffLoanRequests />} />
            <Route path="profile" element={<StaffProfile />} />
            <Route path="settings" element={<StaffSettings />} />
          </Route>

          {/* Customer Routes */}
          <Route path="/customer" element={
            <ProtectedRoute allowedRoles={['customer']}>
              <CustomerLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/customer/dashboard" replace />} />
            <Route path="dashboard" element={<CustomerDashboard />} />
            <Route path="my-account" element={<CustomerMyAccount />} />
            <Route path="transactions" element={<CustomerTransactions />} />
            <Route path="transfer" element={<CustomerTransfer />} />
            <Route path="loan-request" element={<CustomerLoanRequest />} />
            <Route path="profile" element={<CustomerProfile />} />
            <Route path="settings" element={<CustomerSettings />} />
          </Route>

          {/* 404 Page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;