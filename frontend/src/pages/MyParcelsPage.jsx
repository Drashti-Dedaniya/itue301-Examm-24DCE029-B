import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import ParcelCard from '../components/ParcelCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const STATUSES = ['All', 'booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'];

export default function MyParcelsPage() {
  const { token, logout } = useAuth();
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const trackingQuery = (searchParams.get('tracking') || '').trim().toLowerCase();

  useEffect(() => {
    async function loadParcels() {
      try {
        const response = await fetch(`${API}/api/v1/parcels/my`, { headers: { Authorization: `Bearer ${token}` } });
        if (response.status === 401) {
          logout();
          navigate('/', { replace: true });
          return;
        }
        if (!response.ok) throw new Error('Parcel request failed.');
        const result = await response.json();
        setParcels(result.data || result.parcels || []);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadParcels();
  }, [token]);

  async function cancelParcel(trackingId) {
    const parcel = parcels.find((item) => item.trackingId === trackingId);
    if (!parcel) return;
    try {
      const response = await fetch(`${API}/api/v1/parcels/${parcel._id}/cancel`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await response.json();
      if (response.ok) {
        const updatedParcel = result.data || result.parcel;
        setParcels((current) => current.map((item) => item._id === parcel._id ? updatedParcel : item));
      }
    } catch {
      setError(true);
    }
  }

  const visibleParcels = parcels.filter((parcel) => {
    const matchesStatus = filter === 'All' || parcel.status === filter;
    const matchesTracking = !trackingQuery || parcel.trackingId?.toLowerCase().includes(trackingQuery);
    return matchesStatus && matchesTracking;
  });

  return (
    <main className="panel">
      <div className="page-head">
        <div><span className="eyebrow">YOUR SHIPMENTS</span><h2>My parcels</h2><p className="muted">All your deliveries, together in one place.</p></div>
        <select aria-label="Filter parcels by status" value={filter} onChange={(event) => setFilter(event.target.value)}>
          {STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
        </select>
      </div>
      {loading ? <p>Loading your parcels…</p> : error ? <p className="error">Unable to load your parcels. Please try again.</p> : visibleParcels.length ? (
        <div className="grid">{visibleParcels.map((parcel) => <ParcelCard key={parcel._id} {...parcel} onCancel={cancelParcel} />)}</div>
      ) : (
        <section className="empty"><span>✳</span><h3>No parcels to show</h3><p>Your next delivery starts with a booking.</p><Link className="primary" to="/book">Book a parcel ↗</Link></section>
      )}
    </main>
  );
}