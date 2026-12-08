import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function NavBar() {
  const { customer, token, logout } = useAuth();
  const [trackingId, setTrackingId] = useState('');
  const navigate = useNavigate();

  function searchParcels(event) {
    event.preventDefault();
    const query = trackingId.trim();
    if (query) navigate(`/my-parcels?tracking=${encodeURIComponent(query)}`);
  }

  return (
    <header className="site-header">
      <div className="topbar">
        <Link className="brand" to="/" aria-label="SwiftParcel home">Swift<span>Parcel</span></Link>
        <div className="delivery-location"><small>Delivering across</small><strong>India</strong></div>
        <form className="tracking-search" onSubmit={searchParcels} role="search">
          <input aria-label="Search by tracking ID" value={trackingId} onChange={(event) => setTrackingId(event.target.value)} placeholder="Search by tracking ID" />
          <button type="submit">Search</button>
        </form>
        <Link className="header-account" to={token ? '/my-parcels' : '/'}>
          <small>Hello, {customer?.name?.split(' ')[0] || 'sign in'}</small><strong>Account</strong>
        </Link>
        <Link className="header-account parcels-link" to="/my-parcels"><small>Deliveries</small><strong>My parcels</strong></Link>
        {token && <button className="header-signout" onClick={logout}>Sign out</button>}
      </div>
      <nav className="categorybar" aria-label="Main navigation">
        <Link to="/book"><b>+</b> Book a parcel</Link>
        <Link to="/my-parcels">Track a delivery</Link>
        <Link to="/agent">Agent tools</Link>
        <span>Reliable delivery, from pickup to doorstep</span>
      </nav>
    </header>
  );
}