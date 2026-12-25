export default function Stats({ applications }) {
  const count = (status) => applications.filter((a) => a.status === status).length;
  const items = [
    ['Total', applications.length],
    ['Applied', count('Applied')],
    ['Interview', count('Interview')],
    ['Offer', count('Offer')],
    ['Rejected', count('Rejected')],
  ];

  return (
    <section className="stats">
      {items.map(([label, value]) => (
        <div className="card" key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}
