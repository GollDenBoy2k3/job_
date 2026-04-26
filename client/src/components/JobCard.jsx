import { useState } from 'react';
import { Link } from 'react-router-dom';

const getSavedJobs = () => {
  if (typeof window === 'undefined') return [];
  return JSON.parse(localStorage.getItem('savedJobs') || '[]');
};

const toggleSavedJob = (jobId) => {
  const saved = getSavedJobs();
  const existing = saved.includes(jobId);
  const next = existing ? saved.filter((id) => id !== jobId) : [...saved, jobId];
  localStorage.setItem('savedJobs', JSON.stringify(next));
  return !existing;
};

const JobCard = ({ job }) => {
  const [saved, setSaved] = useState(getSavedJobs().includes(job._id));

  const handleSave = () => {
    const nextSaved = toggleSavedJob(job._id);
    setSaved(nextSaved);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{job.title}</h3>
          <p className="text-sm text-slate-500">{job.company?.name} • {job.location}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">{job.jobType}</span>
      </div>
      <p className="mt-3 text-sm text-slate-600 line-clamp-3">{job.description}</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-sm text-slate-700">
        <span>Salary: ${job.salary}</span>
        <div className="flex items-center gap-3">
          <button onClick={handleSave} className="rounded-full bg-slate-100 px-4 py-2 text-slate-700 hover:bg-slate-200">
            {saved ? 'Unsave' : 'Save'}
          </button>
          <Link to={`/jobs/${job._id}`} className="text-sky-600 hover:underline">
            View details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
