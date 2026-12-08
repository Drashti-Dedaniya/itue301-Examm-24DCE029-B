import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch(`${API}/api/v1/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Registration failed.');
      setMessage('Account created. You can now sign in.');
      setTimeout(() => navigate('/'), 700);
    } catch (error) {
      setMessage(error.message || 'Could not reach the API. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="panel">
      <span className="eyebrow">GET STARTED</span><h2>Create account</h2>
      <p className="muted">Join SwiftParcel to book and track deliveries.</p>
      <form onSubmit={submit} className="fields">
        {Object.keys(form).map((field) => (
          <label key={field}>{field[0].toUpperCase() + field.slice(1)}
            <input required type={field === 'email' ? 'email' : field === 'password' ? 'password' : 'text'} minLength={field === 'password' ? 8 : undefined} value={form[field]} onChange={(event) => setForm({ ...form, [field]: event.target.value })} />
          </label>
        ))}
        <button className="primary" disabled={busy}>{busy ? 'Creating account…' : 'Create account ↗'}</button>
      </form>
      {message && <p className={message.startsWith('Account') ? 'success' : 'error'}>{message}</p>}
      <p className="form-note">Already registered? <Link to="/">Sign in</Link></p>
    </main>
  );
}