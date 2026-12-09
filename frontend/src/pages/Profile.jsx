import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, loading, saveAuth, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  if (loading) {
    return (
      <Layout>
        <section className="px-16 py-24 max-w-3xl mx-auto">Loading...</section>
      </Layout>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    try {
      const data = await apiRequest('/api/auth/profile', {
        method: 'PUT',
        body: JSON.stringify({ name, email }),
      });
      saveAuth(data.token, data.user);
      setMessage('Profile updated successfully.');
    } catch (err) {
      setMessage(err.message);
    }
  }

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <Layout>
      <section className="px-6 md:px-16 py-24 max-w-3xl mx-auto">
        <h1 className="text-4xl uppercase tracking-wider mb-12">My Profile</h1>

        {message && <p className="mb-6 text-sm text-green-600">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block text-sm uppercase mb-2">Full Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-sm uppercase mb-2">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border px-4 py-3"
            />
          </div>

          <button className="border px-10 py-3 uppercase hover:bg-black hover:text-white transition cursor-pointer">
            Save Changes
          </button>
        </form>

        <div className="mt-12 flex gap-6">
          <Link to="/order-history" className="text-sm underline">
            Order History
          </Link>
          <button onClick={handleLogout} className="text-sm underline cursor-pointer">
            Logout
          </button>
        </div>
      </section>
    </Layout>
  );
}
