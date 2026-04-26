import { useEffect, useState } from 'react';
import api from '../api/api.js';
import JobCard from '../components/JobCard.jsx';

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('');
  const [salaryRange, setSalaryRange] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = {
        search,
        location,
        jobType,
        experienceLevel,
      };
      if (salaryRange) {
        const [min, max] = salaryRange.split('-').map(Number);
        params.minSalary = min;
        params.maxSalary = max;
      }
      const { data } = await api.get('/jobs', { params });
      setJobs(data.jobs);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div>
      <div className="mb-6 rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold">Find your next opportunity</h1>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <input value={search} onChange={(e) => setSearch(e.target.value)} className="rounded-xl border border-slate-200 p-3" placeholder="Keyword" />
          <input value={location} onChange={(e) => setLocation(e.target.value)} className="rounded-xl border border-slate-200 p-3" placeholder="Location" />
          <select value={salaryRange} onChange={(e) => setSalaryRange(e.target.value)} className="rounded-xl border border-slate-200 p-3">
            <option value="">Salary range</option>
            <option value="0-50000">0 - 50k</option>
            <option value="50000-100000">50k - 100k</option>
            <option value="100000-200000">100k+</option>
          </select>
          <select value={jobType} onChange={(e) => setJobType(e.target.value)} className="rounded-xl border border-slate-200 p-3">
            <option value="">Job type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
          <select value={experienceLevel} onChange={(e) => setExperienceLevel(e.target.value)} className="rounded-xl border border-slate-200 p-3">
            <option value="">Experience level</option>
            <option value="Junior">Junior</option>
            <option value="Mid">Mid</option>
            <option value="Senior">Senior</option>
            <option value="Lead">Lead</option>
          </select>
          <button onClick={fetchJobs} className="rounded-xl bg-sky-600 px-5 py-3 text-white hover:bg-sky-700">Search</button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {loading ? (
          <div className="rounded-3xl bg-white p-10 text-center">Loading jobs...</div>
        ) : jobs.length ? (
          jobs.map((job) => <JobCard key={job._id} job={job} />)
        ) : (
          <div className="rounded-3xl bg-white p-10 text-center">No jobs found.</div>
        )}
      </div>
    </div>
  );
};

export default Home;
