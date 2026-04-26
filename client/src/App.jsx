import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import JobDetail from './pages/JobDetail.jsx';
import CandidateDashboard from './pages/CandidateDashboard.jsx';
import RecruiterDashboard from './pages/RecruiterDashboard.jsx';
import PostJob from './pages/PostJob.jsx';
import Profile from './pages/Profile.jsx';
import CompanyProfile from './pages/CompanyProfile.jsx';
import RecruiterJobs from './pages/RecruiterJobs.jsx';
import SavedJobs from './pages/SavedJobs.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Header from './components/Header.jsx';
import Toast from './components/Toast.jsx';
import { useAuth } from './context/AuthContext.jsx';

function App() {
  const { user, toast } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard/candidate" element={<CandidateDashboard />} />
            <Route path="/saved-jobs" element={<SavedJobs />} />
            <Route path="/dashboard/recruiter" element={<RecruiterDashboard />} />
            <Route path="/company" element={<CompanyProfile />} />
            <Route path="/my-jobs" element={<RecruiterJobs />} />
            <Route path="/post-job" element={<PostJob />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
      <Toast toast={toast} />
    </div>
  );
}

export default App;
