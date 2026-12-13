import { Link } from 'react-router-dom';

export default function About() {
  return (
    <section className="site-panel site-stack">
      <span className="site-eyebrow">About</span>
      <h1 className="site-title">One platform for three kinds of teams.</h1>
      <p className="muted site-prose">
        Companies, colleges and people starting their careers often juggle separate tools, each with its own login and its own
        clutter. Peka puts them behind a single sign-in and shows each person only what their role needs, so an employee, a
        student and a recruiter each open a screen that makes sense to them.
      </p>
      <div className="site-tiles three">
        <div className="site-tile">
          <h3>Role based</h3>
          <p>HR and college admins manage their own people. Everyone else gets a focused view of their own work.</p>
        </div>
        <div className="site-tile">
          <h3>Simple</h3>
          <p>A clean, consistent interface that works on desktop, tablet and phone.</p>
        </div>
        <div className="site-tile">
          <h3>Growing</h3>
          <p>Accounts, roles and dashboards work today. Tools inside each module are coming in later phases.</p>
        </div>
      </div>
      <div><Link className="btn btn-primary" to="/contact">Talk to us</Link></div>
    </section>
  );
}
