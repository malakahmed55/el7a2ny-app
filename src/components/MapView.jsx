import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { destination } from '../utils'

const pin = (emoji, kind) =>
  L.divIcon({ className: 'pin ' + kind, html: `<span>${emoji}</span>`, iconSize: [34, 34], iconAnchor: [17, 17] })

/**
 * Leaflet + OpenStreetMap.
 *  markers: [{ pos:[lat,lng], emoji, kind:'user'|'provider'|'station'|'dest', label? }]
 *  lines:   [{ path:[[lat,lng]…], color, dashed?, weight? }]
 *  circle:  { pos, radiusM } | null
 *  fitKey:  change this value to re-fit the view to everything drawn
 *  onPick:  (pos) => void   – tap/click the map to choose a location
 */
export default function MapView({ center, zoom = 14, markers = [], lines = [], circle = null, height = 260, fitKey = 'x', onPick = null, interactive = true }) {
  const el = useRef(null)
  const map = useRef(null)
  const layer = useRef(null)
  const pickRef = useRef(onPick)
  pickRef.current = onPick

  useEffect(() => {
    const m = L.map(el.current, { zoomControl: false, attributionControl: true, dragging: interactive, scrollWheelZoom: false, doubleClickZoom: interactive, touchZoom: interactive, tap: false }).setView(center, zoom)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(m)
    if (interactive) L.control.zoom({ position: 'bottomright' }).addTo(m)
    layer.current = L.layerGroup().addTo(m)
    m.on('click', e => pickRef.current && pickRef.current([e.latlng.lat, e.latlng.lng]))
    map.current = m
    const t = setTimeout(() => m.invalidateSize(), 60)
    return () => {
      clearTimeout(t)
      m.remove()
      map.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // redraw overlays on every change (cheap: a handful of shapes)
  useEffect(() => {
    const g = layer.current
    if (!g) return
    g.clearLayers()
    if (circle) L.circle(circle.pos, { radius: circle.radiusM, color: '#E63946', weight: 1.5, dashArray: '6 6', fillColor: '#E63946', fillOpacity: 0.07 }).addTo(g)
    lines.forEach(l => L.polyline(l.path, { color: l.color, weight: l.weight || 5, opacity: 0.9, dashArray: l.dashed ? '8 8' : null }).addTo(g))
    markers.forEach(mk => {
      const m = L.marker(mk.pos, { icon: pin(mk.emoji, mk.kind), keyboard: false }).addTo(g)
      if (mk.label) m.bindTooltip(mk.label, { direction: 'top', offset: [0, -14] })
    })
  })

  // (re)fit when fitKey changes
  useEffect(() => {
    const m = map.current
    if (!m) return
    const pts = [...markers.map(x => x.pos), ...lines.flatMap(l => l.path)]
    if (circle) [0, 90, 180, 270].forEach(b => pts.push(destination(circle.pos, circle.radiusM / 1000, b)))
    if (pts.length > 1) m.fitBounds(L.latLngBounds(pts), { padding: [32, 32], maxZoom: 16, animate: false })
    else m.setView(pts[0] || center, zoom, { animate: false })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitKey])

  return <div className="map" style={{ height }}><div ref={el} className="map-el" /></div>
}
