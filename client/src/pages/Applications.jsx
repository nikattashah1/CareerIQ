import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as api from '../api';
import ApplicationList from '../components/ApplicationList';

export default function Applications() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.getApplications().then(setApplications).catch((err) => setError(err.message));
  }, []);

  const remove = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    try {
      await api.deleteApplication(id);
      setApplications((current) => current.filter((application) => application._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const text = search.toLowerCase();
  const visible = applications.filter(
    (application) =>
      (status === 'All' || application.status === status) &&
      `${application.company} ${application.position}`.toLowerCase().includes(text)
  );

  return (
    <main>
      <section className="page-heading">
        <div>
          <span className="eyebrow">YOUR JOB SEARCH</span>
          <h1>Applications</h1>
          <p>Track each role and keep follow-ups on schedule.</p>
        </div>
        <button onClick={() => navigate('/applications/new')}>Add application</button>
      </section>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="filters">
        <input
          placeholder="Search company or position"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          {['All', 'Applied', 'Interview', 'Offer', 'Rejected'].map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </div>
      <ApplicationList
        applications={visible}
        totalApplications={applications.length}
        onEdit={(application) => navigate(`/applications/${application._id}/edit`)}
        onDelete={remove}
      />
    </main>
  );
}
