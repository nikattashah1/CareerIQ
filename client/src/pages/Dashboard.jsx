import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as api from '../api';
import useAuth from '../context/useAuth';

const statuses = ['Applied', 'Interview', 'Offer', 'Rejected'];

const localDate = (value) => {
  const [year, month, day] = value.slice(0, 10).split('-').map(Number);
  return new Date(year, month - 1, day);
};

const formatDate = (value) =>
  new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(
    localDate(value)
  );

const getGreeting = (hour) => {
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

export default function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    let active = true;
    api
      .getApplications()
      .then((data) => {
        if (active) setApplications(data);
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
  }, []);

  const now = new Date();
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const throughThirdDay = new Date(today);
  throughThirdDay.setDate(throughThirdDay.getDate() + 3);
  const attentionApplications = applications
    .filter((application) => {
      if (!application.followUpDate || application.status === 'Rejected') return false;
      return localDate(application.followUpDate) <= throughThirdDay;
    })
    .sort((first, second) =>
      first.followUpDate.localeCompare(second.followUpDate)
    );
  const latestApplications = [...applications]
    .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt))
    .slice(0, 5);
  const counts = statuses.map((status) => ({
    status,
    count: applications.filter((application) => application.status === status).length,
  }));
  const total = applications.length;
  const greeting = getGreeting(now.getHours());

  return (
    <main>
      <section className="dashboard-welcome">
        <div>
          <span className="eyebrow">YOUR JOB SEARCH</span>
          <h1>{greeting}, {user?.name || 'there'}. Welcome to CareerIQ</h1>
          <p>Here’s what’s moving in your job search today.</p>
        </div>
        <Link className="primary-link" to="/applications/new">Add application</Link>
      </section>

      {error && <p className="error" role="alert">{error}</p>}
      {loading ? (
        <p>Loading your applications...</p>
      ) : (
        <>
          <section className="dashboard-section">
            <div className="section-heading">
              <div>
                <h2>Needs your attention</h2>
                <p>Follow-ups that are overdue or due in the next 3 days.</p>
              </div>
              {attentionApplications.length > 0 && (
                <span className="attention-count">{attentionApplications.length}</span>
              )}
            </div>
            {attentionApplications.length ? (
              <ul className="dashboard-attention">
                {attentionApplications.map((application) => {
                  const followUp = localDate(application.followUpDate);
                  const overdue = followUp < today;
                  return (
                    <li className={`card attention-item ${overdue ? 'overdue' : ''}`} key={application._id}>
                      <div>
                        <h3>{application.position}</h3>
                        <p>{application.company}</p>
                      </div>
                      <div className="attention-meta">
                        <span className={`attention-date ${overdue ? 'overdue' : ''}`}>
                          {overdue ? 'Overdue' : 'Follow up'} · {formatDate(application.followUpDate)}
                        </span>
                        <span className={`badge ${application.status}`}>{application.status}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="card dashboard-empty">
                <span className="empty-icon" aria-hidden="true">✓</span>
                <div>
                  <h3>You’re all caught up</h3>
                  <p>No follow-ups are due right now. You’ve got this.</p>
                </div>
              </div>
            )}
          </section>

          <section className="card pipeline-section">
            <div className="section-heading">
              <div>
                <h2>Your pipeline</h2>
                <p>{total ? `${total} application${total === 1 ? '' : 's'} in progress` : 'Your application stages at a glance.'}</p>
              </div>
            </div>
            <div className="pipeline-bar" role="img" aria-label={counts.map(({ status, count }) => `${status}: ${count}`).join(', ')}>
              {counts.map(({ status, count }) => (
                <span
                  className={`pipeline-segment ${status}`}
                  key={status}
                  style={{ width: `${total ? (count / total) * 100 : 0}%` }}
                />
              ))}
            </div>
            <div className="pipeline-legend">
              {counts.map(({ status, count }) => (
                <div className="pipeline-count" key={status}>
                  <span className={`pipeline-dot ${status}`} />
                  <span>{status}</span>
                  <strong>{count}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="dashboard-section latest-section">
            <div className="section-heading">
              <div>
                <h2>Latest applications</h2>
                <p>Your 5 most recently added opportunities.</p>
              </div>
              {total > 0 && <Link to="/applications">View all</Link>}
            </div>
            {latestApplications.length ? (
              <ul className="dashboard-latest">
                {latestApplications.map((application) => (
                  <li className="card latest-item" key={application._id}>
                    <div className="latest-title">
                      <h3>{application.position}</h3>
                      <p>{application.company}{application.location && ` · ${application.location}`}</p>
                    </div>
                    <div className="latest-meta">
                      <span className={`badge ${application.status}`}>{application.status}</span>
                      {application.appliedDate && <small>Applied {formatDate(application.appliedDate)}</small>}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="card dashboard-empty first-application">
                <span className="empty-icon" aria-hidden="true">+</span>
                <div>
                  <h3>Your next opportunity starts here</h3>
                  <p>Add your first application and keep every next step in one place.</p>
                </div>
                <Link className="primary-link" to="/applications/new">Add your first application</Link>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}
