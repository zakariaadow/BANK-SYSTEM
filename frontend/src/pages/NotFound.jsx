import { Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-blue-600">404</h1>
        <div className="w-24 h-24 mx-auto my-6">
          <img 
            src="https://images.unsplash.com/photo-1575534320258-05f0bc5eb5e4?w=100&h=100&fit=crop" 
            alt="Nairobi CBD"
            className="rounded-full w-full h-full object-cover"
          />
        </div>
        <h2 className="text-2xl font-semibold text-gray-800 mt-4">Page Not Found</h2>
        <p className="text-gray-600 mt-2">The page you are looking for does not exist.</p>
        <Link to="/" className="btn-primary inline-flex items-center gap-2 mt-6">
          <FaHome />
          Go Home
        </Link>
        <div className="mt-8 text-sm text-gray-500">
          <p>📍 Kenyatta Avenue, Nairobi CBD</p>
          <p>📞 0723582548</p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;