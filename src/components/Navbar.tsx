import { Link } from 'react-router-dom';
import { Bus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <Bus className="w-8 h-8" />
            <span className="text-xl font-bold">Where Is My Bus</span>
          </Link>
          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className="hover:text-blue-200 transition-colors font-medium"
            >
              Home
            </Link>
            {user ? (
              <>
                <Link
                  to="/tickets/my"
                  className="hover:text-blue-200 transition-colors font-medium"
                >
                  My Tickets
                </Link>
                <button
                  onClick={logout}
                  className="bg-white/10 hover:bg-white/20 text-sm font-medium px-3 py-1 rounded-md"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hover:text-blue-200 transition-colors font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="hover:text-blue-200 transition-colors font-medium"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
