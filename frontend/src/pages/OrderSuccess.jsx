import { Link, Navigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';

export default function OrderSuccess() {
  const { user, loading } = useAuth();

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

  return (
    <Layout>
      <section className="px-6 md:px-16 py-20">
        <h1 className="text-4xl mb-6">Order Confirmed!</h1>
        <p className="text-gray-700">
          Thank you for your order. Your order has been successfully placed and is being processed.
        </p>
        <div className="mt-6 flex gap-4">
          <Link to="/" className="border px-6 py-3 inline-block btn-hover">
            Back to Home
          </Link>
          <Link to="/order-history" className="border px-6 py-3 inline-block btn-hover">
            View Order History
          </Link>
        </div>
      </section>
    </Layout>
  );
}
