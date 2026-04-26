import { useEffect, useState } from 'react';
import api from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';

const RecruiterDashboard = () => {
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

  const updateStatus = async (applicationId, status) => {
    try {
      await api.put(`/applications/${applicationId}/status`, { status });
      setApplications((prev) => prev.map((app) => app._id === applicationId ? { ...app, status } : app));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold">Recruiter dashboard</h2>
        <p className="mt-2 text-slate-600">Hi {user?.name}, manage your applicants.</p>
      </div>
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h3 className="text-xl font-semibold">Applicants</h3>
        {loading ? (
          <div className="mt-4 text-slate-600">Loading applicants...</div>
        ) : applications.length ? (
          <div className="mt-4 space-y-4">
            {applications.map((app) => (
              <div key={app._id} className="rounded-2xl border border-slate-200 p-4">
                <p className="font-semibold">{app.job?.title}</p>
                <p className="text-sm text-slate-600">Candidate: {app.user?.name}</p>
                <p className="text-sm text-slate-600">Status: {app.status}</p>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => updateStatus(app._id, 'accepted')} className="rounded-xl bg-emerald-600 px-4 py-2 text-white">Accept</button>
                  <button onClick={() => updateStatus(app._id, 'rejected')} className="rounded-xl bg-rose-600 px-4 py-2 text-white">Reject</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 text-slate-600">No applicants found yet.</div>
        )}
      </div>
    </div>
  );
};

export default RecruiterDashboard;
