import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const label = (s) => s.replace('_', ' ').replace(/^\w/, (c) => c.toUpperCase());

export default function TopBar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  return (
    <header className="topbar">
      <span className="muted caption">{label(user.role)}</span>
      <div className="user-menu">
        <button className="user-trigger" onClick={() => setOpen((o) => !o)} aria-haspopup="menu" aria-expanded={open}>
          <span className="avatar">{user.name.slice(0, 1).toUpperCase()}</span>
          <span>{user.name}</span>
        </button>
        {open && (
          <div className="menu" role="menu">
            <p className="caption muted" style={{ padding: '8px 16px' }}>{user.email}</p>
            <button className="side-link" role="menuitem" onClick={logout}>Sign out</button>
          </div>
        )}
      </div>
    </header>
  );
}
