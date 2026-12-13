import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components';
import { useAuth } from '../../context/AuthContext';
import { errorMessage } from '../../services/api';
import { homeFor } from '../../config/nav';

// Seeded accounts (server/src/seed/seed.js). Only non-admin roles are offered on this public page.
const ACCOUNTS = [
  { email: 'employee@peka.demo', label: 'Employee', module: 'HR' },
  { email: 'student@peka.demo', label: 'Student', module: 'College' },
  { email: 'fresher@peka.demo', label: 'Fresher', module: 'Freshers' },
  { email: 'recruiter@peka.demo', label: 'Recruiter', module: 'Freshers' },
];
const DEMO_PASSWORD = 'Demo@1234';

export default function Demo() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');

  const enter = async (email) => {
    setBusy(email);
    setError('');
    try {
      const user = await login(email, DEMO_PASSWORD);
      navigate(homeFor(user));
    } catch (err) {
      setError(errorMessage(err));
      setBusy('');
    }
  };

  return (
    <section className="site-panel site-stack">
      <span className="site-eyebrow">Demo</span>
      <h1 className="site-title">Look around with a sample account.</h1>
      <p className="muted site-prose">Choose a role and you will be signed in straight away. This is shared sample data.</p>
      {error && <div className="notice" role="alert">{error}</div>}
      <div className="site-tiles">
        {ACCOUNTS.map((a) => (
          <div key={a.email} className="site-tile">
            <h3>{a.label}</h3>
            <p>{a.module} module</p>
            <Button disabled={!!busy} onClick={() => enter(a.email)}>
              {busy === a.email ? 'Signing in…' : `Enter as ${a.label.toLowerCase()}`}
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
