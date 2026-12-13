import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import logoMark from '../../assets/logo-mark.png';
import logoWhite from '../../assets/logo-white.png';
import { useAuth } from '../../context/AuthContext';
import { SERVICES, SITE_LINKS } from '../../config/site';
import '../../styles/site.css';

export default function SiteLayout() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [onLight, setOnLight] = useState(false);

  // The navbar has no colour of its own, so its text follows what is behind it: navy over white panels, white elsewhere.
  useEffect(() => {
    const check = () => {
      const nav = document.querySelector('.site-nav').getBoundingClientRect();
      const middle = nav.top + nav.height / 2;
      setOnLight([...document.querySelectorAll('.site-panel')].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= middle && r.bottom >= middle;
      }));
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [pathname]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
  }, [pathname]);

  return (
    <div className="site">
      <header className={`site-nav ${onLight ? 'on-light' : ''}`}>
        <Link to="/" className="site-brand">
          <img src={onLight ? logoMark : logoWhite} alt="" />
          <span>Peka</span>
        </Link>
        <button type="button" className="btn btn-secondary btn-sm site-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
          Menu
        </button>
        <div className={`site-menu ${open ? 'open' : ''}`}>
          <nav className="site-links" aria-label="Site">
            {SITE_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}>{l.label}</NavLink>
            ))}
          </nav>
          <div className="site-actions">
            {user ? (
              <Link className="btn btn-primary" to="/dashboard">Dashboard</Link>
            ) : (
              <>
                <Link className="btn btn-ghost" to="/login">Login</Link>
                <Link className="btn btn-primary" to="/start">Get started</Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-cols">
          <div>
            <Link to="/" className="site-footer-brand">
              <img src={logoWhite} alt="" />
              <span>Peka</span>
            </Link>
            <p>One platform for HR, college and fresher career teams.</p>
          </div>
          <div>
            <h3>Services</h3>
            {SERVICES.map((s) => <Link key={s.slug} to={`/services/${s.slug}`}>{s.name}</Link>)}
          </div>
          <div>
            <h3>Company</h3>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h3>Try it</h3>
            <Link to="/demo">Demo</Link>
            <Link to="/start">Get started</Link>
            <Link to="/login">Login</Link>
          </div>
        </div>
        <div className="site-legal">
          <span>© {new Date().getFullYear()} Peka</span>
          <span>Product by <a href="https://foundrystudio.in" target="_blank" rel="noreferrer">foundrystudio.in</a></span>
        </div>
      </footer>
    </div>
  );
}
