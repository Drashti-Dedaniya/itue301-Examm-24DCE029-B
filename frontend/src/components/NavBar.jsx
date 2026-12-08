import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function NavBar() {
  const { token, logout } = useAuth();

  return (
    <nav>
      <Link className="brand" to="/">Swift<span>Parcel</span></Link>
      <div>
        <Link to="/book">Book parcel</Link>
        <Link to="/my-parcels">My parcels</Link>
        <Link to="/agent">Agent</Link>
        {token && <button className="ghost" onClick={logout}>Sign out</button>}
      </div>
    </nav>
  );
}