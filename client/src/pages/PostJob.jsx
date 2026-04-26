import { useState } from 'react';
import api from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';

const PostJob = () => {
  const { user, showToast } = useAuth();
  const [form, setForm] = useState({
    title: '',
    description: '',
    location: '',
    salary: '',
    jobType: 'Full-time',
    experienceLevel: 'Junior',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/jobs', { ...form, salary: Number(form.salary) });
      showToast('Job posted successfully');
      setForm({ title: '', description: '', location: '', salary: '', jobType: 'Full-time', experienceLevel: 'Junior' });
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to post job');
    }
  };

  if (user?.role !== 'recruiter' && user?.role !== 'admin') {
    return <div className="rounded-3xl bg-white p-8 shadow-sm">Only recruiters can post jobs.</div>;
  }

  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold">Post a new job</h2>
      {error && <div className="mt-4 rounded-xl bg-red-100 p-3 text-red-700">{error}</div>}
      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <input name="title" value={form.title} onChange={handleChange} className="rounded-xl border border-slate-200 p-3" placeholder="Job title" required />
        <textarea name="description" value={form.description} onChange={handleChange} className="rounded-xl border border-slate-200 p-3" placeholder="Job description" rows="5" required />
        <input name="location" value={form.location} onChange={handleChange} className="rounded-xl border border-slate-200 p-3" placeholder="Location" required />
        <input name="salary" value={form.salary} onChange={handleChange} className="rounded-xl border border-slate-200 p-3" placeholder="Salary" type="number" required />
        <div className="grid gap-4 md:grid-cols-2">
          <select name="jobType" value={form.jobType} onChange={handleChange} className="rounded-xl border border-slate-200 p-3">
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
          <select name="experienceLevel" value={form.experienceLevel} onChange={handleChange} className="rounded-xl border border-slate-200 p-3">
            <option value="Junior">Junior</option>
            <option value="Mid">Mid</option>
            <option value="Senior">Senior</option>
            <option value="Lead">Lead</option>
          </select>
        </div>
        <button type="submit" className="rounded-xl bg-sky-600 px-5 py-3 text-white hover:bg-sky-700">Create job</button>
      </form>
    </div>
  );
};

export default PostJob;
