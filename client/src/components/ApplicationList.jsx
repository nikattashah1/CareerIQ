const dateKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate()
  ).padStart(2, '0')}`;

const today = dateKey(new Date());
const threeDaysAhead = (() => {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  return dateKey(date);
})();

const formatDate = (date) => {
  const [year, month, day] = date.slice(0, 10).split('-').map(Number);
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(
    new Date(year, month - 1, day)
  );
};

export default function ApplicationList({ applications, totalApplications, onEdit, onDelete }) {
  if (applications.length === 0) {
    return totalApplications === 0 ? (
      <section className="empty-state card">
        <div className="empty-icon" aria-hidden="true">+</div>
        <h2>Your next opportunity starts here</h2>
        <p>Add your first application to keep every opportunity and follow-up in view.</p>
      </section>
    ) : (
      <section className="empty-state card">
        <h2>No matching applications</h2>
        <p>Try another search or status filter.</p>
      </section>
    );
  }

  return (
    <ul className="list">
      {applications.map((a) => (
        <li
          className={`card application-card ${
            a.followUpDate?.slice(0, 10) >= today && a.followUpDate?.slice(0, 10) <= threeDaysAhead
              ? 'follow-up-soon'
              : ''
          }`}
          key={a._id}
        >
          <div>
            <h3>{a.position}</h3>
            <p>
              {a.company}
              {a.location && `, ${a.location}`}
            </p>
            <div className="application-details">
              <small>Applied: {a.appliedDate ? formatDate(a.appliedDate) : 'Date not set'}</small>
              {a.followUpDate && (
                <small className="follow-up-label">
                  Follow up: {formatDate(a.followUpDate)}
                </small>
              )}
              {a.jobUrl && (
                <a href={a.jobUrl} target="_blank" rel="noreferrer">
                  View job
                </a>
              )}
            </div>
            {a.notes && <p className="notes">{a.notes}</p>}
          </div>
          <div className="actions">
            <span className={`badge ${a.status}`}>{a.status}</span>
            <button className="secondary" onClick={() => onEdit(a)}>Edit</button>
            <button className="danger" onClick={() => onDelete(a._id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
