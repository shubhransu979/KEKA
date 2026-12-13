import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('peka_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// A 401 mid-session means the session is gone: clear it and go to login.
// The startup /auth/me check is excluded so a stale token never pushes visitors off public pages;
// AuthContext clears it and ProtectedRoute handles private pages.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const isAuthCall = ['/auth/login', '/auth/register', '/auth/me'].some((path) => err.config?.url?.startsWith(path));
    if (err.response?.status === 401 && !isAuthCall) {
      localStorage.removeItem('peka_token');
      if (location.pathname !== '/login') location.assign('/login');
    }
    return Promise.reject(err);
  }
);

export const errorMessage = (err) => err.response?.data?.message || err.message || 'Something went wrong';
export default api;
