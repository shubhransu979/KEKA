import { Link } from 'react-router-dom';
import { FAQS, ROADMAP, ROLE_GUIDE, SERVICES } from '../../config/site';
import StepsCarousel from './StepsCarousel';

const STEPS = [
  ['Pick your role', 'Employee, student, fresher or recruiter.'],
  ['Create an account', 'Name, email and a password is all it takes.'],
  ['Open your dashboard', 'You land in the module that matches your role.'],
  ['Stay in your lane', 'Each role sees only what it is allowed to see.'],
];

export default function Home() {
  return (
    <>
      <div className="site-cover">
      <section className="site-hero">
        <div>
          <h1>Work, campus and careers in one place.</h1>
          <p>Peka is one platform for companies, colleges and people starting their careers. Sign in once and get a dashboard built around your role, with only what you need on it.</p>
          <div className="site-row">
            <Link className="btn btn-secondary" to="/start">Get started</Link>
            <Link className="btn btn-outline-light" to="/demo">Try the demo</Link>
          </div>
        </div>
      </section>

      <StepsCarousel steps={STEPS} />
      </div>

      <section className="site-panel site-split">
        <div className="site-stack">
          <span className="site-eyebrow">Services</span>
          <h2 className="site-title">Three modules, one sign-in.</h2>
          <p className="muted">HR for workplaces, College for campuses and Freshers for first jobs. Accounts, roles and dashboards work today, and module tools are being added next.</p>
          <div><Link className="btn btn-primary" to="/services">See all services</Link></div>
        </div>
        <div className="site-tiles">
          {SERVICES.map((s, i) => (
            <Link key={s.slug} to={`/services/${s.slug}`} className={`site-tile ${i === 0 ? 'dark' : ''}`}>
              <h3>{s.name}</h3>
              <p>{s.summary}</p>
              <span>Learn more →</span>
            </Link>
          ))}
          <Link to="/demo" className="site-tile tint">
            <h3>Live demo</h3>
            <p>Sign in with a sample account and look around.</p>
            <span>Open demo →</span>
          </Link>
        </div>
      </section>

      <section className="site-panel site-stack">
        <span className="site-eyebrow">Who it is for</span>
        <h2 className="site-title">A clear view for every role.</h2>
        <div className="site-tiles four">
          {ROLE_GUIDE.map(([role, text]) => (
            <div key={role} className="site-tile">
              <h3>{role}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="site-panel site-split">
        <div className="site-stack">
          <span className="site-eyebrow">Roadmap</span>
          <h2 className="site-title">What works now, and what is next.</h2>
          {ROADMAP.map(([phase, status, text]) => (
            <div key={phase} className="site-tile tint">
              <h3>{phase} · {status}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className="site-stack">
          <span className="site-eyebrow">Questions</span>
          <h2 className="site-title">Good to know.</h2>
          <div>
            {FAQS.map(([question, answer]) => (
              <details key={question} className="site-faq">
                <summary>{question}</summary>
                <p className="muted">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
