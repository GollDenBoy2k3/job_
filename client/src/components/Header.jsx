import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="mb-8 flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
      <Link to="/" className="text-2xl font-bold text-slate-900">TopHire</Link>
      <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-700">
        <Link to="/">Jobs</Link>
        {user ? (
          <>
            {user.role === 'candidate' && (
              <>
                <Link to="/dashboard/candidate">Dashboard</Link>
                <Link to="/saved-jobs">Saved jobs</Link>
              </>
            )}
            {(user.role === 'recruiter' || user.role === 'admin') && (
              <>
                <Link to="/dashboard/recruiter">Dashboard</Link>
                <Link to="/my-jobs">My jobs</Link>
                <Link to="/company">Company</Link>
              </>
            )}
            <Link to="/profile">Profile</Link>
            <button onClick={logout} className="rounded-full bg-slate-100 px-4 py-2 hover:bg-slate-200">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="rounded-full bg-slate-100 px-4 py-2 hover:bg-slate-200">Login</Link>
            <Link to="/register" className="rounded-full bg-slate-100 px-4 py-2 hover:bg-slate-200">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
