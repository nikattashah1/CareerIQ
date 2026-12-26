import { useEffect, useState } from 'react';
import * as api from './api';
import Stats from './components/Stats';
import ApplicationForm from './components/ApplicationForm';
import ApplicationList from './components/ApplicationList';

export default function App() {
  const [applications, setApplications] = useState([]);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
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
    load();
  }, []);

  // Returns true on success so the form knows it can clear itself
  const save = async (data) => {
    try {
      if (editing) await api.updateApplication(editing._id, data);
      else await api.createApplication(data);
      setEditing(null);
      await load();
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
      await load();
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

  return (
    <main>
      <header className="app-header">
        <div>
          <span className="eyebrow">JOB SEARCH, ORGANIZED</span>
          <h1>CareerIQ</h1>
          <p>Keep every application, interview, and follow-up moving forward.</p>
        </div>
        <span className="header-note">Your next move, at a glance.</span>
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
