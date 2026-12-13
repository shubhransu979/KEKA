import { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import logo from '../../assets/logo.png';
import { Button, Input, Select } from '../../components';
import { useAuth } from '../../context/AuthContext';
import { errorMessage } from '../../services/api';
import { homeFor } from '../../config/nav';

const ROLE_OPTIONS = [
  { value: 'employee', label: 'Employee (HR)' },
  { value: 'student', label: 'Student (College)' },
  { value: 'fresher', label: 'Fresher (Career prep)' },
  { value: 'recruiter', label: 'Recruiter (Career prep)' },
];

export default function Register() {
  const { user, register, activeModule } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const wanted = params.get('role');
  const initialRole = ROLE_OPTIONS.some((o) => o.value === wanted) ? wanted : 'employee';
  const [form, setForm] = useState({ name: '', email: '', password: '', role: initialRole });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={homeFor(user, activeModule)} replace />;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const u = await register(form);
      navigate(homeFor(u), { replace: true });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth">
      <div className="auth-card">
        <Link to="/" aria-label="Back to home"><img className="auth-logo" src={logo} alt="Peka" /></Link>
        <div>
          <h1>Create your account.</h1>
          <p className="muted">Admin accounts are created by an administrator.</p>
        </div>
        <form className="auth-form" onSubmit={submit}>
          {error && <div className="notice" role="alert">{error}</div>}
          <Input label="Full name" required value={form.name} onChange={set('name')} />
          <Input label="Email" type="email" required autoComplete="email" value={form.email} onChange={set('email')} />
          <Input label="Password (min 8 characters)" type="password" required minLength={8} autoComplete="new-password" value={form.password} onChange={set('password')} />
          <Select label="I am a" options={ROLE_OPTIONS} value={form.role} onChange={set('role')} />
          <Button type="submit" block disabled={busy}>{busy ? 'Creating…' : 'Create account'}</Button>
        </form>
        <p className="muted">Already registered? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
