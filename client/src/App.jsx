import { useEffect, useState } from 'react';
import * as api from './api';
import Stats from './components/Stats';
import ApplicationForm from './components/ApplicationForm';
import ApplicationList from './components/ApplicationList';
import AuthScreen from './components/AuthScreen';

export default function App() {
  const [token, setToken] = useState(() => api.getToken());
  const [applications, setApplications] = useState([]);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [authError, setAuthError] = useState('');

  const refreshApplications = async () => {
    try {
      setApplications(await api.getApplications());
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleUnauthorized = () => {
      setToken(null);
      setAuthError('Your session has expired. Please log in again.');
    };
    api.setUnauthorizedHandler(handleUnauthorized);
    return () => api.setUnauthorizedHandler(null);
  }, []);

  useEffect(() => {
    if (!token) return undefined;

    let active = true;
    api
      .getApplications()
      .then((data) => {
        if (active) {
          setApplications(data);
          setError('');
        }
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  const authenticate = (newToken) => {
    api.setToken(newToken);
    setToken(newToken);
    setLoading(true);
    setAuthError('');
    setError('');
  };

  const logout = () => {
    api.clearToken();
    setToken(null);
    setApplications([]);
    setEditing(null);
    setError('');
    setAuthError('');
    setLoading(false);
  };

  // Returns true on success so the form knows it can clear itself
  const save = async (data) => {
    try {
      if (editing) await api.updateApplication(editing._id, data);
      else await api.createApplication(data);
      setEditing(null);
      await refreshApplications();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    try {
      await api.deleteApplication(id);
      if (editing?._id === id) setEditing(null);
      await refreshApplications();
    } catch (err) {
      setError(err.message);
    }
  };

  const text = search.toLowerCase();
  const visible = applications.filter(
    (a) =>
      (status === 'All' || a.status === status) &&
      `${a.company} ${a.position}`.toLowerCase().includes(text)
  );

  if (!token) {
    return <AuthScreen onAuthenticated={authenticate} initialError={authError} />;
  }

  return (
    <main>
      <header className="app-header">
        <div>
          <span className="eyebrow">JOB SEARCH, ORGANIZED</span>
          <h1>CareerIQ</h1>
          <p>Keep every application, interview, and follow-up moving forward.</p>
        </div>
        <div className="header-actions">
          <span className="header-note">Your next move, at a glance.</span>
          <button type="button" className="logout-button" onClick={logout}>Log out</button>
        </div>
      </header>

      {error && <p className="error">{error}</p>}

      <Stats applications={applications} />

      <ApplicationForm
        key={editing?._id || 'new'}
        editing={editing}
        onSave={save}
        onCancel={() => setEditing(null)}
      />

      <div className="filters">
        <input
          placeholder="Search company or position"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          {['All', 'Applied', 'Interview', 'Offer', 'Rejected'].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ApplicationList
          applications={visible}
          totalApplications={applications.length}
          onEdit={setEditing}
          onDelete={remove}
        />
      )}
    </main>
  );
}
