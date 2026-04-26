import { useEffect, useState } from 'react';
import api from '../api/api.js';
import JobCard from '../components/JobCard.jsx';

const getSavedJobs = () => {
  if (typeof window === 'undefined') return [];
  return JSON.parse(localStorage.getItem('savedJobs') || '[]');
};

const SavedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSavedJobs = async () => {
      setLoading(true);
      try {
        const ids = getSavedJobs();
        const promises = ids.map((id) => api.get(`/jobs/${id}`).then((res) => res.data));
        const result = await Promise.all(promises);
        setJobs(result);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchSavedJobs();
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold">Saved jobs</h2>
        <p className="mt-2 text-slate-600">Review jobs you bookmarked for later.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {loading ? (
          <div className="rounded-3xl bg-white p-10 text-center">Loading saved jobs...</div>
        ) : jobs.length ? (
          jobs.map((job) => <JobCard key={job._id} job={job} />)
        ) : (
          <div className="rounded-3xl bg-white p-10 text-center">No saved jobs found.</div>
        )}
      </div>
    </div>
  );
};

export default SavedJobs;
