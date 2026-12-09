import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { apiRequest, formatIDR } from '../../api';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  async function loadOrders() {
    try {
      const data = await apiRequest('/api/admin/orders');
      setOrders(data.orders || []);
    } catch {
      setOrders([]);
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function completeOrder(id) {
    await apiRequest(`/api/admin/orders/${id}`, { method: 'PUT' });
    loadOrders();
  }

  return (
    <AdminLayout>
      <div className="p-8 bg-gradient-to-br from-gray-50 to-gray-200 min-h-screen rounded-xl">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Manage Orders</h1>
            <p className="text-gray-600">Incoming customer orders</p>
          </div>

          {orders.length > 0 ? (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Order #{order.id}</h3>
                      <p className="text-sm text-gray-600">
                        {new Date(order.created_at).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      {order.status === 'pending' ? (
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                          Pending
                        </span>
                      ) : (
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                          Completed
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 uppercase mb-1">Customer</p>
                      <p className="font-medium text-gray-900">{order.name}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 uppercase mb-1">Phone</p>
                      <p className="font-medium text-gray-900">{order.phone}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 uppercase mb-1">Address</p>
                      <p className="font-medium text-gray-900 text-sm">{order.address}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Items:</p>
                    <div className="flex flex-wrap gap-2">
                      {order.items.map((item, idx) => (
                        <span
                          key={idx}
                          className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                        >
                          {item.product?.name} ({item.qty}x)
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t">
                    <p className="text-2xl font-bold text-gray-900">
                      Rp {formatIDR(order.total)}
                    </p>
                    {order.status === 'pending' ? (
                      <button
                        onClick={() => completeOrder(order.id)}
                        className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 cursor-pointer"
                      >
                        Complete Order
                      </button>
                    ) : (
                      <span className="text-green-600 font-medium">Order Completed</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <i className="bi bi-receipt text-6xl text-gray-300 mb-4 block"></i>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders yet</h3>
              <p className="text-gray-600">Customer orders will appear here</p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
