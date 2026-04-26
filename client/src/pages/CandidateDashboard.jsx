import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/api.js';

const CandidateDashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/applications');
        setApplications(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold">Candidate dashboard</h2>
        <p className="mt-2 text-slate-600">Welcome back, {user?.name}</p>
      </div>
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h3 className="text-xl font-semibold">Your applications</h3>
        {loading ? (
          <div className="mt-4 text-slate-600">Loading...</div>
        ) : applications.length ? (
          <div className="mt-4 space-y-4">
            {applications.map((app) => (
              <div key={app._id} className="rounded-2xl border border-slate-200 p-4">
                <p className="font-semibold">{app.job?.title}</p>
                <p className="text-sm text-slate-600">Status: {app.status}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 text-slate-600">You have not applied to any jobs yet.</div>
        )}
      </div>
    </div>
  );
};

export default CandidateDashboard;
