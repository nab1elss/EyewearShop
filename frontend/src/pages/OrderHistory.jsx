import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { apiRequest, formatIDR } from '../api';
import { useAuth } from '../context/AuthContext';

export default function OrderHistory() {
  const { user, loading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!user) return;
    apiRequest('/api/orders/my')
      .then((data) => setOrders(data.orders || []))
      .catch(() => setOrders([]))
      .finally(() => setFetching(false));
  }, [user]);

  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">Loading...</div>
      </Layout>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-6">Order History</h1>

        {fetching ? (
          <p className="text-gray-600">Loading orders...</p>
        ) : orders.length > 0 ? (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white shadow-md rounded-lg p-6 border">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold">Order #{order.id}</h2>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      order.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : order.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
                <p className="text-gray-600 mb-2">
                  Date: {new Date(order.created_at).toLocaleString()}
                </p>
                <p className="text-gray-600 mb-4">Total: Rp {formatIDR(order.total)}</p>

                <h3 className="text-lg font-medium mb-2">Items Ordered:</h3>
                <ul className="list-disc list-inside space-y-1">
                  {order.items.map((item, idx) => (
                    <li key={idx}>
                      {item.product?.name} - {item.qty} x Rp {formatIDR(item.price)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No orders yet.</p>
        )}
      </div>
    </Layout>
  );
}
