import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { apiRequest, formatIDR } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { user, loading } = useAuth();
  const { items, grandTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [modalOpen, setModalOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (loading) {
    return (
      <Layout>
        <section className="px-16 py-20">Loading...</section>
      </Layout>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await apiRequest('/api/orders', {
        method: 'POST',
        body: JSON.stringify({
          phone,
          address,
          items: items.map((i) => ({ product_id: i.product_id, quantity: i.quantity })),
        }),
      });
      clearCart();
      navigate('/order-success');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Layout>
      <section className="px-6 md:px-16 py-20">
        <h1 className="text-4xl mb-10">Checkout</h1>

        <table className="w-full border mb-8">
          <tbody>
            {items.map((item) => (
              <tr key={item.product_id} className="border-b">
                <td className="p-3">{item.name}</td>
                <td className="p-3">
                  {item.quantity} x IDR {formatIDR(item.price)}
                </td>
                <td className="p-3 text-right">IDR {formatIDR(item.price * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="text-right mb-6 font-semibold">Total: IDR {formatIDR(grandTotal)}</div>

        <button
          onClick={() => setModalOpen(true)}
          className="border px-6 py-3 w-full btn-hover cursor-pointer"
        >
          Place Order
        </button>

        {modalOpen && (
          <div className="fixed inset-0 bg-gray-600/50 overflow-y-auto h-full w-full z-50 flex items-center justify-center">
            <div className="mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
              <div className="mt-2 text-center">
                <h3 className="text-lg font-medium text-gray-900">Checkout Form</h3>
                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                <form onSubmit={handleSubmit} className="mt-4">
                  <input
                    value={user.name}
                    placeholder="Full Name"
                    className="border p-2 w-full mb-2 bg-gray-50"
                    readOnly
                  />
                  <input
                    type="email"
                    value={user.email}
                    placeholder="Email"
                    className="border p-2 w-full mb-2 bg-gray-50"
                    readOnly
                  />
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="border p-2 w-full mb-2"
                    required
                  />
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Address"
                    className="border p-2 w-full mb-2"
                    required
                  />
                  <div className="flex items-center gap-3 py-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-4 py-2 bg-blue-500 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-blue-700 cursor-pointer"
                    >
                      {submitting ? 'Processing...' : 'Place Order'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="px-4 py-2 bg-gray-300 text-gray-900 text-base font-medium rounded-md w-full shadow-sm hover:bg-gray-400 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </section>
    </Layout>
  );
}
