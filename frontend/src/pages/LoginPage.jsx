import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(email, password);
      navigate('/my-parcels');
    } catch (loginError) {
      setError(loginError.message || 'Unable to sign in. Check your details and make sure the API is running.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login">
      <section className="login-form">
        <div className="form-inner">
          <h1>Sign in</h1>
          <p className="muted">Access your SwiftParcel account and deliveries.</p>
          <form onSubmit={submit}>
            <label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /></label>
            <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required /></label>
            {error && <p className="error">{error}</p>}
            <button className="primary wide" disabled={busy}>{busy ? 'Signing in…' : 'Continue'}</button>
          </form>
          <p className="terms-note">By continuing, you agree to SwiftParcel’s terms of service and privacy notice.</p>
        </div>
      </section>
      <section className="login-create"><span>New to SwiftParcel?</span><Link to="/register">Create your account</Link></section>
    </main>
  );
}