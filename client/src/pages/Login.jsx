import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, showToast } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      login(data);
      showToast('Logged in successfully');
      navigate('/');
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl bg-white p-8 shadow-md">
      <h2 className="text-2xl font-semibold">Login</h2>
      {error && <div className="mt-4 rounded-xl bg-red-100 p-3 text-red-700">{error}</div>}
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-slate-200 p-3" placeholder="Email" type="email" required />
        <input value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-slate-200 p-3" placeholder="Password" type="password" required />
        <button type="submit" className="w-full rounded-xl bg-sky-600 px-4 py-3 text-white hover:bg-sky-700">Login</button>
      </form>
      <p className="mt-4 text-sm text-slate-600">
        Don’t have an account? <Link to="/register" className="text-sky-600">Register</Link>
      </p>
    </div>
  );
};

export default Login;
