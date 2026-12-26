import { Navigate, NavLink, Outlet, useLocation } from 'react-router-dom';
import useAuth from '../context/useAuth';

export default function ProtectedLayout() {
  const { user, loading, token, profileError, signOut, authMessage } = useAuth();
  const location = useLocation();

  if (loading) return <main><p>Loading your account...</p></main>;
  if (!token) {
    return <Navigate to="/login" replace state={{ message: authMessage, from: location }} />;
  }
  if (profileError) {
    return (
      <main>
        <p className="error" role="alert">{profileError}</p>
        <button onClick={signOut}>Log out</button>
      </main>
    );
  }
  if (!user) return <main><p>Loading your account...</p></main>;

  return (
    <>
      <nav className="navbar">
        <NavLink className="brand" to="/dashboard">CareerIQ</NavLink>
        <div className="nav-links">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/applications">Applications</NavLink>
          <NavLink to="/applications/new">Add application</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </div>
        <div className="nav-account">
          <span>{user.name || user.email}</span>
          <button className="secondary" onClick={signOut}>Logout</button>
        </div>
      </nav>
      <Outlet />
    </>
  );
}
