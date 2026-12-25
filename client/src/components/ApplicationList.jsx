export default function ApplicationList({ applications, onEdit, onDelete }) {
  if (applications.length === 0) return <p>No applications found.</p>;

  return (
    <ul className="list">
      {applications.map((a) => (
        <li className="card" key={a._id}>
          <div>
            <h3>{a.position}</h3>
            <p>
              {a.company}
              {a.location && `, ${a.location}`}
            </p>
            <small>
              Applied: {a.appliedDate?.slice(0, 10)}
              {a.notes && ` | ${a.notes}`}
            </small>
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
