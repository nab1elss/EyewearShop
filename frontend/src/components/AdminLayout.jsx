import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout({ children }) {
  const { user, loading, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  function handleLogout() {
    logout();
    navigate('/login');
  }

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="bg-gray-100 font-sans min-h-screen flex">
      {/* SIDEBAR */}
      <aside className="fixed top-0 left-0 w-64 h-screen bg-gradient-to-b from-gray-600 to-gray-800 text-white shadow-xl z-50 flex flex-col justify-between">
        <div className="p-6">
          <div className="flex items-center mb-8">
            <i className="bi bi-shield-check text-2xl mr-3"></i>
            <h2 className="text-xl font-bold tracking-wide">ADMIN PANEL</h2>
          </div>

          <nav className="space-y-2">
            <Link
              to="/admin/dashboard"
              className={`flex items-center px-4 py-3 rounded-lg hover:bg-gray-700 ${
                location.pathname === '/admin/dashboard' ? 'bg-gray-700' : ''
              }`}
            >
              <i className="bi bi-speedometer2 mr-3"></i>
              Dashboard
            </Link>

            <Link
              to="/admin/products"
              className={`flex items-center px-4 py-3 rounded-lg hover:bg-gray-700 ${
                location.pathname.startsWith('/admin/products') ? 'bg-gray-700' : ''
              }`}
            >
              <i className="bi bi-box-seam mr-3"></i>
              Products
            </Link>

            <Link
              to="/admin/orders"
              className={`flex items-center px-4 py-3 rounded-lg hover:bg-gray-700 ${
                location.pathname.startsWith('/admin/orders') ? 'bg-gray-700' : ''
              }`}
            >
              <i className="bi bi-receipt mr-3"></i>
              Orders
            </Link>

            <Link
              to="/"
              className="flex items-center px-4 py-3 rounded-lg hover:bg-gray-700 text-gray-200"
            >
              <i className="bi bi-shop mr-3"></i>
              Storefront
            </Link>
          </nav>
        </div>

        <div className="p-6">
          <p className="text-center text-sm text-gray-300 mb-1">Logged in as</p>
          <p className="text-center font-medium mb-4">{user.name}</p>
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg cursor-pointer"
          >
            <i className="bi bi-box-arrow-right mr-1"></i> Logout
          </button>
        </div>
      </aside>

      {/* CONTENT AREA */}
      <div className="pl-64 flex-1 flex flex-col min-h-screen">
        <header className="bg-white shadow px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Berkah Lens Admin</h1>
            <span className="text-gray-600">{today}</span>
          </div>
        </header>

        <main className="flex-1 p-6 bg-gray-100 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
