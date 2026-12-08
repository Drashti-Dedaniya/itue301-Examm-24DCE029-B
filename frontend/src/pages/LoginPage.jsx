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
      <section className="login-art">
        <div className="orbit o1" /><div className="orbit o2" />
        <span className="eyebrow">COURIER, REIMAGINED</span>
        <h1>Every delivery<br />has a <i>destination.</i></h1>
        <p>Book, follow and receive your parcels with confidence.</p>
        <div className="route-line">✦ ━━━━━━━━━━━━━━━━ ◉<small>LOCAL HUB&nbsp; → &nbsp;YOUR DOOR</small></div>
        <div className="art-foot">SWIFTPARCEL LOGISTICS <span>✳ &nbsp; Always in motion</span></div>
      </section>
      <section className="login-form">
        <div className="form-inner">
          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to continue</h2>
          <p className="muted">Your parcels are just a moment away.</p>
          <form onSubmit={submit}>
            <label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /></label>
            <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required /></label>
            {error && <p className="error">{error}</p>}
            <button className="primary wide" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'} <span>↗</span></button>
          </form>
          <p className="form-note">New to SwiftParcel? <Link to="/register">Create an account</Link></p>
          <div className="secure">◈ &nbsp; Your delivery data is secure and encrypted</div>
        </div>
      </section>
    </main>
  );
}