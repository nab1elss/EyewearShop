import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { saveAuth } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const data = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      saveAuth(data.token, data.user);
      if (data.user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Layout>
      <section className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4">
        <div className="w-full max-w-md border p-10">
          <h1 className="text-3xl uppercase tracking-widest mb-10 text-center">Login</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="text-red-500 text-center text-sm">{error}</div>}

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full border px-4 py-3 focus:outline-none"
              required
            />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full border px-4 py-3 focus:outline-none"
              required
            />

            <button
              type="submit"
              disabled={submitting}
              className="w-full border py-3 uppercase hover:bg-black hover:text-white transition cursor-pointer"
            >
              {submitting ? 'Signing in...' : 'Login'}
            </button>
          </form>

          <p className="text-sm text-center mt-8">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="underline">
              Sign Up
            </Link>
          </p>
        </div>
      </section>
    </Layout>
  );
}
