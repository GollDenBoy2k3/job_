import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';

const getSavedJobs = () => {
  if (typeof window === 'undefined') return [];
  return JSON.parse(localStorage.getItem('savedJobs') || '[]');
};

const isJobSaved = (jobId) => getSavedJobs().includes(jobId);

const toggleSavedJob = (jobId) => {
  const saved = getSavedJobs();
  const next = saved.includes(jobId) ? saved.filter((id) => id !== jobId) : [...saved, jobId];
  localStorage.setItem('savedJobs', JSON.stringify(next));
  return !saved.includes(jobId);
};

const JobDetail = () => {
  const [job, setJob] = useState(null);
  const [message, setMessage] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [saved, setSaved] = useState(false);
  const { user, showToast } = useAuth();
  const { id } = useParams();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await api.get(`/jobs/${id}`);
        setJob(data);
        setSaved(isJobSaved(data._id));
      } catch (error) {
        console.error(error);
      }
    };
    fetchJob();
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/applications/${id}/apply`, { resumeUrl, coverLetter });
      setMessage('Application submitted successfully');
      showToast('Application sent');
    } catch (error) {
      setMessage(error?.response?.data?.message || 'Apply failed');
    }
  };

  const handleSave = () => {
    const nextSaved = toggleSavedJob(id);
    setSaved(nextSaved);
    showToast(nextSaved ? 'Saved job' : 'Removed from saved jobs');
  };

  return (
    <div className="space-y-6">
      {job ? (
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-3 md:flex-row md:justify-between md:items-start">
            <div>
              <h1 className="text-3xl font-semibold">{job.title}</h1>
              <p className="mt-2 text-slate-600">{job.company?.name} • {job.location}</p>
            </div>
            <div className="flex flex-col gap-3">
              <div className="rounded-2xl bg-slate-100 px-4 py-3 text-slate-800">
                <p className="text-sm">Salary</p>
                <p className="text-xl font-semibold">${job.salary}</p>
              </div>
              <button onClick={handleSave} className="rounded-full bg-sky-600 px-4 py-2 text-white hover:bg-sky-700">
                {saved ? 'Unsave job' : 'Save job'}
              </button>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <p className="font-semibold">Job type</p>
              <p>{job.jobType}</p>
            </div>
            <div>
              <p className="font-semibold">Experience</p>
              <p>{job.experienceLevel}</p>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            <div>
              <h2 className="text-xl font-semibold">Description</h2>
              <p className="mt-3 text-slate-700 whitespace-pre-line">{job.description}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold">Company</h2>
              <p className="mt-3 text-slate-700">{job.company?.description || 'Company details not available'}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl bg-white p-8 shadow-sm">Loading job details...</div>
      )}
      {user?.role === 'candidate' && (
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold">Apply for this job</h2>
          {message && <div className="mt-4 rounded-xl bg-slate-100 p-3 text-slate-800">{message}</div>}
          <form onSubmit={handleApply} className="mt-6 space-y-4">
            <input value={resumeUrl} onChange={(e) => setResumeUrl(e.target.value)} className="w-full rounded-xl border border-slate-200 p-3" placeholder="Resume URL" required />
            <textarea value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} className="w-full rounded-xl border border-slate-200 p-3" placeholder="Cover letter" rows="4" />
            <button type="submit" className="rounded-xl bg-sky-600 px-5 py-3 text-white hover:bg-sky-700">Submit application</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default JobDetail;
