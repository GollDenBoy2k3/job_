import { useEffect, useState } from 'react';
import api from '../api/api.js';
import { useAuth } from '../context/AuthContext.jsx';

const Profile = () => {
  const { user, login, showToast } = useAuth();
  const [profile, setProfile] = useState({ name: '', profile: { phone: '', location: '', experience: '', skills: '', bio: '' } });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const { data } = await api.get('/users/me');
        setProfile({ name: data.name, profile: { ...data.profile, skills: data.profile?.skills?.join(', ') || '' } });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const handleChange = (e) => {
    if (e.target.name === 'name') {
      setProfile({ ...profile, name: e.target.value });
    } else {
      setProfile({ ...profile, profile: { ...profile.profile, [e.target.name]: e.target.value } });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: profile.name,
        profile: {
          ...profile.profile,
          skills: profile.profile.skills.split(',').map((skill) => skill.trim()).filter(Boolean),
        },
      };
      const { data } = await api.put('/users/me', payload);
      login({ ...user, ...data });
      showToast('Profile updated');
    } catch (err) {
      setError(err?.response?.data?.message || 'Update failed');
    }
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('cv', file);

    try {
      await api.post('/users/me/cv', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      showToast('CV uploaded');
    } catch (err) {
      setError(err?.response?.data?.message || 'CV upload failed');
    }
  };

  if (loading) {
    return <div className="rounded-3xl bg-white p-8 shadow-sm">Loading profile…</div>;
  }

  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold">Profile</h2>
      {error && <div className="mt-4 rounded-xl bg-red-100 p-3 text-red-700">{error}</div>}
      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <input name="name" value={profile.name} onChange={handleChange} className="rounded-xl border border-slate-200 p-3" placeholder="Full name" required />
        <input name="phone" value={profile.profile.phone || ''} onChange={handleChange} className="rounded-xl border border-slate-200 p-3" placeholder="Phone" />
        <input name="location" value={profile.profile.location || ''} onChange={handleChange} className="rounded-xl border border-slate-200 p-3" placeholder="Location" />
        <input name="experience" value={profile.profile.experience || ''} onChange={handleChange} className="rounded-xl border border-slate-200 p-3" placeholder="Experience level" />
        <input name="skills" value={profile.profile.skills || ''} onChange={handleChange} className="rounded-xl border border-slate-200 p-3" placeholder="Skills (comma separated)" />
        <textarea name="bio" value={profile.profile.bio || ''} onChange={handleChange} className="rounded-xl border border-slate-200 p-3" placeholder="Short bio" rows="4" />
        <button className="rounded-xl bg-sky-600 px-5 py-3 text-white hover:bg-sky-700">Save profile</button>
      </form>
      <div className="mt-8 rounded-3xl bg-slate-50 p-6">
        <h3 className="text-xl font-semibold">Upload CV</h3>
        <p className="mt-2 text-slate-600">Upload your resume as a PDF to attach to applications.</p>
        <input type="file" accept="application/pdf" onChange={handleUpload} className="mt-4" />
      </div>
    </div>
  );
};

export default Profile;
