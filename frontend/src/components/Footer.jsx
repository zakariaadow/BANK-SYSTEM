const Footer = () => {
  return (
    <footer className="bg-white shadow-lg mt-8">
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold mb-2">🏦 Bank System</h3>
            <p className="text-gray-600 text-sm">
              A comprehensive banking management system for all your financial needs.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Quick Links</h3>
            <ul className="text-gray-600 text-sm space-y-1">
              <li><a href="/about" className="hover:text-blue-600">About Us</a></li>
              <li><a href="/contact" className="hover:text-blue-600">Contact</a></li>
              <li><a href="/login" className="hover:text-blue-600">Login</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Contact</h3>
            <p className="text-gray-600 text-sm">Email: support@banksystem.com</p>
            <p className="text-gray-600 text-sm">Phone: +1-234-567-8900</p>
          </div>
        </div>
        <div className="border-t mt-6 pt-4 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Bank System. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;