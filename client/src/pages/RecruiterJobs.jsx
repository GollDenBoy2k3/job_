import { useEffect, useState } from 'react';
import api from '../api/api.js';

const RecruiterJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/jobs/my');
      setJobs(data);
    } catch (error) {
      console.error(error);
      setMessage('Unable to load jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/jobs/${id}`);
      setJobs((prev) => prev.filter((job) => job._id !== id));
    } catch (error) {
      setMessage(error?.response?.data?.message || 'Unable to delete job');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold">My posted jobs</h2>
        <p className="mt-2 text-slate-600">Manage jobs you have posted and review applicants.</p>
      </div>
      {message && <div className="rounded-3xl bg-rose-50 p-4 text-rose-700">{message}</div>}
      {loading ? (
        <div className="rounded-3xl bg-white p-10 text-center">Loading jobs…</div>
      ) : jobs.length ? (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
                <div>
                  <h3 className="text-xl font-semibold">{job.title}</h3>
                  <p className="text-sm text-slate-600">{job.location} • ${job.salary}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => handleDelete(job._id)} className="rounded-xl bg-rose-600 px-4 py-2 text-white hover:bg-rose-700">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-white p-10 text-center">You have not posted any jobs yet.</div>
      )}
    </div>
  );
};

export default RecruiterJobs;
