import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function NotFound() {
  return (
    <div className="centered">
      <div className="auth-card">
        <img className="auth-logo" src={logo} alt="Peka" />
        <h1>Page not found.</h1>
        <p className="muted">That page does not exist.</p>
        <Link className="btn btn-primary" to="/">Go home</Link>
      </div>
    </div>
  );
}
