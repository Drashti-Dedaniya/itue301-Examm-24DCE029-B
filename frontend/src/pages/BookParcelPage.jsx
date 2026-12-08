import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function BookParcelPage() {
  const { token } = useAuth();
  const [hubs, setHubs] = useState([]);
  const [form, setForm] = useState({ originHubId: '', destinationCity: '', weightKg: '', serviceType: 'standard' });
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch(`${API}/api/v1/hubs`)
      .then((response) => response.json())
      .then((result) => setHubs(result.data || result.hubs || []))
      .catch(() => setMessage('Could not load hubs. Check that the API is running.'));
  }, []);

  const estimate = Math.round((50 + 20 * (Number(form.weightKg) || 0)) * (form.serviceType === 'express' ? 1.5 : 1));

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch(`${API}/api/v1/parcels`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...form, weightKg: Number(form.weightKg) }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Booking failed.');
      setMessage(`Booked! Tracking ID: ${result.data?.trackingId || result.trackingId}`);
    } catch (error) {
      setMessage(error.message || 'Could not reach the API. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="panel">
      <span className="eyebrow">SHIP SOMETHING</span><h2>Book a parcel</h2>
      <p className="muted">Choose from our delivery network across {hubs.length} cities.</p>
      <form onSubmit={submit} className="fields">
        <label>Origin hub
          <select required value={form.originHubId} onChange={(event) => setForm({ ...form, originHubId: event.target.value })}>
            <option value="">Choose a hub</option>
            {hubs.filter((hub) => hub.isOperational).map((hub) => <option key={hub._id} value={hub._id}>{hub.name} · {hub.city}</option>)}
          </select>
        </label>
        <label>Destination city
          <select required value={form.destinationCity} onChange={(event) => setForm({ ...form, destinationCity: event.target.value })}>
            <option value="">Choose a destination</option>
            {[...new Set(hubs.map((hub) => hub.city))].sort().map((city) => <option key={city} value={city}>{city}</option>)}
          </select>
        </label>
        <label>Weight (kg)
          <input type="number" min="0.1" max="30" step="0.1" required value={form.weightKg} onChange={(event) => setForm({ ...form, weightKg: event.target.value })} />
        </label>
        <label>Service type
          <select value={form.serviceType} onChange={(event) => setForm({ ...form, serviceType: event.target.value })}>
            <option value="standard">Standard</option><option value="express">Express</option>
          </select>
        </label>
        <div className="estimate">Estimated charge: <strong>₹{estimate}</strong></div>
        <button className="primary" disabled={busy}>{busy ? 'Booking…' : 'Confirm booking ↗'}</button>
      </form>
      {message && <p className={message.startsWith('Booked!') ? 'success' : 'error'}>{message}</p>}
    </main>
  );
}