import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';
import { ADMIN_ROLES, homeFor } from './config/nav';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Unauthorized from './pages/Unauthorized';
import NotFound from './pages/NotFound';
import SiteLayout from './pages/site/SiteLayout';
import Home from './pages/site/Home';
import About from './pages/site/About';
import Services from './pages/site/Services';
import ServiceDetail from './pages/site/ServiceDetail';
import Contact from './pages/site/Contact';
import Demo from './pages/site/Demo';
import Start from './pages/site/Start';

// Role-based redirect from "/dashboard" to the user's own module.
function DashboardRedirect() {
  const { user, activeModule } = useAuth();
  return <Navigate to={homeFor(user, activeModule)} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/start" element={<Start />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardRedirect />} />
        <Route element={<AppLayout />}>
          <Route path="/hr" element={<Dashboard module="hr" />} />
          <Route path="/college" element={<Dashboard module="college" />} />
          <Route path="/freshers" element={<Dashboard module="freshers" />} />
          <Route element={<ProtectedRoute roles={ADMIN_ROLES} />}>
            <Route path="/users" element={<Users />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
