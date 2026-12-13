import { Navigate } from 'react-router-dom';
import { Badge, Card, StatTile } from '../components';
import { useAuth } from '../context/AuthContext';
import { MODULES } from '../config/nav';

const COMING = {
  hr: ['Attendance', 'Leave', 'Performance', 'Payroll'],
  college: ['Courses', 'Attendance', 'Marks and results'],
  freshers: ['Jobs and ATS', 'Interview prep', 'Mock interviews'],
};

// Shared placeholder dashboard; each module page replaces it in Phases 3-5.
export default function Dashboard({ module }) {
  const { user, activeModule, setActiveModule } = useAuth();
  const allowed = user.module === 'all' || user.module === module;
  if (!allowed) return <Navigate to="/unauthorized" replace />;
  if (user.module === 'all' && activeModule !== module) setActiveModule(module);

  return (
    <>
      <section className="hero">
        <span className="caption muted">{MODULES[module]} module</span>
        <h1>Hello, {user.name.split(' ')[0]}.</h1>
        <p className="muted">You are signed in as {user.role.replace('_', ' ')}.</p>
      </section>

      <div className="stat-grid">
        <StatTile label="Module" value={MODULES[module]} />
        <StatTile label="Role" value={user.role.replace('_', ' ')} />
        <StatTile label="Account" value="Active" hint="Signed in" />
      </div>

      <Card title="Coming next">
        <div className="toolbar">
          {COMING[module].map((c) => <Badge key={c}>{c}</Badge>)}
        </div>
      </Card>
    </>
  );
}
