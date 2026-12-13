import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import logo from '../../assets/logo.png';
import { Button, Input } from '../../components';
import { useAuth } from '../../context/AuthContext';
import { errorMessage } from '../../services/api';
import { homeFor } from '../../config/nav';

export default function Login() {
  const { user, login, activeModule } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={homeFor(user, activeModule)} replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const u = await login(form.email, form.password);
      navigate(location.state?.from?.pathname || homeFor(u), { replace: true });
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
          <h1>Welcome back.</h1>
          <p className="muted">Sign in to continue to Peka.</p>
        </div>
        <form className="auth-form" onSubmit={submit}>
          {error && <div className="notice" role="alert">{error}</div>}
          <Input label="Email" type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Password" type="password" required autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <Button type="submit" block disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</Button>
        </form>
        <p className="muted">New here? <Link to="/register">Create an account</Link></p>
      </div>
    </div>
  );
}
