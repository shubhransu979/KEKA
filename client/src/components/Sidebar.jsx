import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';
import { useAuth } from '../context/AuthContext';
import { MODULES, navFor } from '../config/nav';

export default function Sidebar() {
  const { user, activeModule, setActiveModule } = useAuth();
  const isSuper = user.role === 'superadmin';
  return (
    <aside className="sidebar">
      <div className="brand">
        <img className="brand-logo" src={logo} alt="" />
        <span className="brand-name">Peka</span>
      </div>

      <div className="switcher">
        <span className="caption">{isSuper ? 'Module' : 'Your module'}</span>
        {(isSuper ? Object.keys(MODULES) : [activeModule]).map((m) => (
          <button
            key={m}
            className={`side-link ${m === activeModule ? 'active' : ''}`}
            onClick={() => isSuper && setActiveModule(m)}
            disabled={!isSuper}
            style={!isSuper ? { cursor: 'default' } : undefined}
          >
            {MODULES[m]}
          </button>
        ))}
      </div>

      <nav className="side-nav" aria-label="Main">
        <span className="caption">Menu</span>
        {navFor(user.role, activeModule).map((item) => (
          <NavLink key={item.to} to={item.to} end className="side-link">
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="side-spacer" />
      <span className="caption">Academic build · Phase 2</span>
    </aside>
  );
}
