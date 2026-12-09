import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { apiRequest, formatIDR } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalProducts: 0,
    pendingOrdersCount: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    apiRequest('/api/admin/dashboard')
      .then((data) => setStats(data))
      .catch(() => {});
  }, []);

  return (
    <AdminLayout>
      <div className="p-8 bg-gradient-to-br from-gray-50 to-gray-200 rounded-xl">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Welcome back, {user?.name}!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-gray-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Total Products
                  </p>
                  <h2 className="text-3xl font-bold text-gray-900 mt-1">{stats.totalProducts}</h2>
                </div>
                <div className="bg-gray-100 p-3 rounded-full">
                  <i className="bi bi-box-seam text-gray-600 text-2xl"></i>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-gray-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Pending Orders
                  </p>
                  <h2 className="text-3xl font-bold text-gray-900 mt-1">
                    {stats.pendingOrdersCount}
                  </h2>
                </div>
                <div className="bg-gray-100 p-3 rounded-full">
                  <i className="bi bi-receipt text-gray-600 text-2xl"></i>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-gray-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Total Revenue
                  </p>
                  <h2 className="text-3xl font-bold text-gray-900 mt-1">
                    Rp {formatIDR(stats.totalRevenue)}
                  </h2>
                </div>
                <div className="bg-gray-100 p-3 rounded-full">
                  <i className="bi bi-cash-stack text-gray-600 text-2xl"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
