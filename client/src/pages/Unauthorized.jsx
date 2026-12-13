import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function Unauthorized() {
  return (
    <div className="centered">
      <div className="auth-card">
        <img className="auth-logo" src={logo} alt="Peka" />
        <h1>No access.</h1>
        <p className="muted">Your role does not have permission to view this page.</p>
        <Link className="btn btn-primary" to="/dashboard">Back to my dashboard</Link>
      </div>
    </div>
  );
}
