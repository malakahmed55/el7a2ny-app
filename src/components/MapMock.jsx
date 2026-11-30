export default function MapMock({ showProvider=true, route=false, height=260 }) {
  return (
    <div className="map" style={{height}}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
        <rect width="400" height="260" fill="#e8eef3"/>
        <path d="M0 200 Q120 150 220 190 T400 120" stroke="#fff" strokeWidth="16" fill="none"/>
        <path d="M60 0 L120 260" stroke="#fff" strokeWidth="12" fill="none"/>
        <path d="M0 80 L400 60" stroke="#fff" strokeWidth="10" fill="none"/>
        <path d="M300 0 L260 260" stroke="#fff" strokeWidth="9" fill="none"/>
        <rect x="140" y="95" width="60" height="45" rx="6" fill="#cfe5d2"/>
        <rect x="310" y="150" width="55" height="40" rx="6" fill="#cfe5d2"/>
        <circle cx="200" cy="160" r="70" fill="#E63946" opacity=".08" stroke="#E63946" strokeDasharray="5 5"/>
        {showProvider && <path d="M120 70 Q150 130 200 160" stroke="#1D2B53" strokeWidth="4" strokeDasharray="8 6" fill="none"/>}
        {route && <path d="M70 200 L180 120 L330 80" stroke="#0E9F8E" strokeWidth="5" fill="none"/>}
        <circle cx="200" cy="160" r="10" fill="#E63946" stroke="#fff" strokeWidth="3"/>
        {showProvider && <g><circle cx="120" cy="70" r="13" fill="#1D2B53" stroke="#fff" strokeWidth="3"/><text x="120" y="75" textAnchor="middle" fontSize="13">🚗</text></g>}
      </svg>
      <span className="map-tag">خريطة (Leaflet + OpenStreetMap هنا)</span>
    </div>
  )
}
