import { useCallback, useEffect, useState } from 'react';
import { Badge, Button, DataTable, Input, Modal, Select } from '../components';
import { useAuth } from '../context/AuthContext';
import api, { errorMessage } from '../services/api';

const ASSIGNABLE = {
  superadmin: ['hr_admin', 'manager', 'employee', 'college_admin', 'faculty', 'student', 'fresher', 'recruiter', 'superadmin'],
  hr_admin: ['manager', 'employee'],
  college_admin: ['faculty', 'student'],
};
const EMPTY = { name: '', email: '', password: '', role: '' };

export default function Users() {
  const { user } = useAuth();
  const roles = ASSIGNABLE[user.role];
  const [data, setData] = useState({ items: [], page: 1, limit: 8, total: 0 });
  const [page, setPage] = useState(1);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ ...EMPTY, role: roles[0] });
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const load = useCallback(() => {
    setLoading(true);
    api.get('/users', { params: { page, limit: 8, q: q || undefined } })
      .then((r) => setData(r.data.data))
      .catch((e) => setToast(errorMessage(e)))
      .finally(() => setLoading(false));
  }, [page, q]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(''), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const create = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/users', form);
      setOpen(false);
      setForm({ ...EMPTY, role: roles[0] });
      setToast('User created');
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const toggle = async (row) => {
    try {
      await api.put(`/users/${row._id}`, { isActive: !row.isActive });
      load();
    } catch (err) { setToast(errorMessage(err)); }
  };

  const remove = async (row) => {
    if (!window.confirm(`Delete ${row.name}?`)) return;
    try {
      await api.delete(`/users/${row._id}`);
      setToast('User deleted');
      load();
    } catch (err) { setToast(errorMessage(err)); }
  };

  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Role', render: (r) => r.role.replace('_', ' ') },
    { key: 'module', header: 'Module' },
    { key: 'isActive', header: 'Status', render: (r) => <Badge positive={r.isActive}>{r.isActive ? 'Active' : 'Disabled'}</Badge> },
    {
      key: 'actions', header: '',
      render: (r) => (
        <div className="toolbar">
          <Button variant="secondary" size="sm" onClick={() => toggle(r)}>{r.isActive ? 'Disable' : 'Enable'}</Button>
          <Button variant="ghost" size="sm" onClick={() => remove(r)}>Delete</Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Users</h1>
          <p className="muted">Create and manage accounts in your scope.</p>
        </div>
        <div className="toolbar">
          <input className="input" placeholder="Search name or email" aria-label="Search users" value={q} onChange={(e) => { setPage(1); setQ(e.target.value); }} />
          <Button onClick={() => setOpen(true)}>Add user</Button>
        </div>
      </div>

      <DataTable columns={columns} rows={data.items} loading={loading} empty="No users found." page={data.page} limit={data.limit} total={data.total} onPage={setPage} />

      <Modal open={open} title="Add user" onClose={() => setOpen(false)}>
        <form className="auth-form" onSubmit={create}>
          {error && <div className="notice" role="alert">{error}</div>}
          <Input label="Full name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="Email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Temporary password (min 8)" type="password" required minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <Select label="Role" options={roles} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">Create user</Button>
          </div>
        </form>
      </Modal>
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
