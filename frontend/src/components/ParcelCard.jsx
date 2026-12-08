const statusColors = {
  booked: 'blue',
  'in-transit': 'orange',
  'out-for-delivery': 'purple',
  delivered: 'green',
  cancelled: 'grey',
};

export default function ParcelCard({ trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel }) {
  return (
    <article className="parcel">
      <div className="parcel-top">
        <span className="eyebrow">TRACKING ID</span>
        <span className="badge" style={{ '--badge': statusColors[status] || 'grey' }}>{status}</span>
      </div>
      <h3>{trackingId}</h3>
      <p>Delivering to <b>{destinationCity}</b></p>
      <div className="parcel-meta">
        <span>{weightKg} kg</span>
        <span>{serviceType === 'express' && <b className="express">EXPRESS · </b>}{serviceType}</span>
        <b>₹{charge}</b>
      </div>
      {status === 'booked' && <button className="cancel" onClick={() => onCancel?.(trackingId)}>Cancel</button>}
    </article>
  );
}