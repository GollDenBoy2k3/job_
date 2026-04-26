import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('candidate');
  const [error, setError] = useState('');
  const { login, showToast } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/register', { name, email, password, role });
      login(data);
      showToast('Account created successfully');
      navigate('/');
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl bg-white p-8 shadow-md">
      <h2 className="text-2xl font-semibold">Create account</h2>
      {error && <div className="mt-4 rounded-xl bg-red-100 p-3 text-red-700">{error}</div>}
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-200 p-3" placeholder="Full name" required />
        <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-slate-200 p-3" placeholder="Email" type="email" required />
        <input value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-slate-200 p-3" placeholder="Password" type="password" required />
        <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full rounded-xl border border-slate-200 p-3">
          <option value="candidate">Candidate</option>
          <option value="recruiter">Recruiter</option>
        </select>
        <button type="submit" className="w-full rounded-xl bg-sky-600 px-4 py-3 text-white hover:bg-sky-700">Register</button>
      </form>
      <p className="mt-4 text-sm text-slate-600">
        Already have an account? <Link to="/login" className="text-sky-600">Login</Link>
      </p>
    </div>
  );
};

export default Register;
