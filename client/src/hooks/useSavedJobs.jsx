const STORAGE_KEY = 'savedJobs';

export const getSavedJobs = () => {
  if (typeof window === 'undefined') return [];
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

export const isJobSaved = (jobId) => getSavedJobs().includes(jobId);

export const saveJob = (jobId) => {
  const saved = getSavedJobs();
  if (!saved.includes(jobId)) {
    saved.push(jobId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }
  return saved;
};

export const removeSavedJob = (jobId) => {
  const saved = getSavedJobs().filter((id) => id !== jobId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  return saved;
};

export const toggleSavedJob = (jobId) => {
  if (isJobSaved(jobId)) {
    return removeSavedJob(jobId);
  }
  return saveJob(jobId);
};

export const clearSavedJobs = () => {
  localStorage.removeItem(STORAGE_KEY);
};
