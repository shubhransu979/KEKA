import { Link, Navigate, useParams } from 'react-router-dom';
import { SERVICES } from '../../config/site';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return <Navigate to="/services" replace />;

  return (
    <section className="site-panel site-stack">
      <span className="site-eyebrow">{service.name}</span>
      <h1 className="site-title">{service.title}</h1>
      <p className="muted site-prose">{service.summary} Roles: {service.roles.join(', ')}.</p>
      <div className="site-tiles">
        <div className="site-tile">
          <h3>Available now</h3>
          <ul>{service.available.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
        <div className="site-tile tint">
          <h3>Coming soon</h3>
          <ul>{service.planned.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </div>
      <div className="site-row">
        <Link className="btn btn-primary" to="/start">Get started</Link>
        <Link className="btn btn-secondary" to="/demo">Try the demo</Link>
      </div>
    </section>
  );
}
