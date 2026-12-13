export default function Card({ title, flat, className = '', children }) {
  return (
    <section className={`card ${flat ? 'card-flat' : ''} ${className}`}>
      {title && <h2 className="card-title">{title}</h2>}
      {children}
    </section>
  );
}
