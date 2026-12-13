import { Link } from 'react-router-dom';
import { SERVICES } from '../../config/site';

export default function Services() {
  return (
    <section className="site-panel site-stack">
      <span className="site-eyebrow">Services</span>
      <h1 className="site-title">Pick your module.</h1>
      <div className="site-tiles three">
        {SERVICES.map((s) => (
          <Link key={s.slug} to={`/services/${s.slug}`} className="site-tile">
            <h3>{s.name}</h3>
            <p>{s.summary}</p>
            <p className="caption">For: {s.roles.join(', ')}</p>
            <span>Learn more →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
