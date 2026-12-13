import { useState } from 'react';
import { Button, Input } from '../../components';
import api, { errorMessage } from '../../services/api';

const EMPTY = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setNotice('');
    try {
      await api.post('/contact', form);
      setForm(EMPTY);
      setNotice('Thanks, your message has been received.');
    } catch (err) {
      setNotice(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="site-panel site-split">
      <div className="site-stack">
        <span className="site-eyebrow">Contact</span>
        <h1 className="site-title">Get in touch.</h1>
        <p className="muted">Questions about a module, or want to try Peka with your team? Send us a message.</p>
      </div>
      <form className="auth-form" onSubmit={submit}>
        {notice && <div className="notice" role="status">{notice}</div>}
        <Input label="Name" required maxLength={100} value={form.name} onChange={set('name')} />
        <Input label="Email" type="email" required value={form.email} onChange={set('email')} />
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" className="input site-textarea" required minLength={10} maxLength={2000} value={form.message} onChange={set('message')} />
        </div>
        <Button type="submit" block disabled={busy}>{busy ? 'Sending…' : 'Send message'}</Button>
      </form>
    </section>
  );
}
