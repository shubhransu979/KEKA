import { Link } from 'react-router-dom';

const CHOICES = [
  { role: 'employee', label: 'I am an employee', text: 'Join the HR module.' },
  { role: 'student', label: 'I am a student', text: 'Join the College module.' },
  { role: 'fresher', label: 'I am a fresher', text: 'Prepare for your first job.' },
  { role: 'recruiter', label: 'I am a recruiter', text: 'Meet freshers who are ready.' },
];

export default function Start() {
  return (
    <section className="site-panel site-stack">
      <span className="site-eyebrow">Get started</span>
      <h1 className="site-title">Who are you?</h1>
      <div className="site-tiles">
        {CHOICES.map((c) => (
          <Link key={c.role} to={`/register?role=${c.role}`} className="site-tile">
            <h3>{c.label}</h3>
            <p>{c.text}</p>
            <span>Create account →</span>
          </Link>
        ))}
      </div>
      <p className="muted">Already registered? <Link to="/login">Sign in</Link></p>
    </section>
  );
}
