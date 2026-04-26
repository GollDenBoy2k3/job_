import { useEffect, useState } from 'react';
import api from '../api/api.js';

const CompanyProfile = () => {
  const [company, setCompany] = useState({ _id: null, name: '', description: '', website: '', location: '' });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const { data } = await api.get('/jobs/company');
        setCompany({ _id: data._id || null, name: data.name || '', description: data.description || '', website: data.website || '', location: data.location || '' });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchCompany();
  }, []);

  const handleChange = (e) => setCompany({ ...company, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put('/jobs/company', company);
      setMessage('Company profile saved');
    } catch (error) {
      setMessage(error?.response?.data?.message || 'Failed to save company');
    }
  };

  if (loading) {
    return <div className="rounded-3xl bg-white p-8 shadow-sm">Loading company profile…</div>;
  }

  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold">Company profile</h2>
      {message && <div className="mt-4 rounded-xl bg-slate-100 p-3 text-slate-800">{message}</div>}
      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <input name="name" value={company.name} onChange={handleChange} className="rounded-xl border border-slate-200 p-3" placeholder="Company name" required />
        <textarea name="description" value={company.description} onChange={handleChange} className="rounded-xl border border-slate-200 p-3" placeholder="Description" rows="4" required />
        <input name="website" value={company.website} onChange={handleChange} className="rounded-xl border border-slate-200 p-3" placeholder="Website" />
        <input name="location" value={company.location} onChange={handleChange} className="rounded-xl border border-slate-200 p-3" placeholder="Location" />
        <button type="submit" className="rounded-xl bg-sky-600 px-5 py-3 text-white hover:bg-sky-700">Save company</button>
      </form>
    </div>
  );
};

export default CompanyProfile;
