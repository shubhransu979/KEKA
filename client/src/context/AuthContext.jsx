import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem('peka_token'));
  const [activeModule, setActiveModule] = useState('hr');

  const accept = useCallback((u) => {
    setUser(u);
    setActiveModule(u.module === 'all' ? 'hr' : u.module);
  }, []);

  useEffect(() => {
    if (!localStorage.getItem('peka_token')) return;
    api.get('/auth/me')
      .then((r) => accept(r.data.data.user))
      .catch(() => localStorage.removeItem('peka_token'))
      .finally(() => setLoading(false));
  }, [accept]);

  const authenticate = useCallback(async (path, body) => {
    const { data } = await api.post(path, body);
    localStorage.setItem('peka_token', data.data.token);
    accept(data.data.user);
    return data.data.user;
  }, [accept]);

  const value = useMemo(
    () => ({
      user,
      loading,
      activeModule,
      setActiveModule,
      login: (email, password) => authenticate('/auth/login', { email, password }),
      register: (body) => authenticate('/auth/register', body),
      logout: () => {
        localStorage.removeItem('peka_token');
        setUser(null);
      },
    }),
    [user, loading, activeModule, authenticate]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
