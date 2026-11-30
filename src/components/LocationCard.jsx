import MapView from './MapView'
import { useApp } from '../store'

/** Shows current position, GPS status, and lets the user tap the map to adjust it. */
export default function LocationCard({ title }) {
  const { t, loc, locate, setLocManual } = useApp()
  const chip = { ok: ['ok', t('gps.on')], loading: ['warn', t('gps.loading')], denied: ['bad', t('gps.denied')], unavailable: ['bad', t('gps.off')], manual: ['ok', t('gps.manual')] }[loc.status]
  return (
    <div className="card">
      <div className="row between">
        <div><b>📍 {title}</b>
          <div className="muted">{loc.accuracy ? t('gps.acc', { n: loc.accuracy }) : loc.status === 'ok' || loc.status === 'manual' ? t('gps.picked') : t('gps.fallback')}</div></div>
        <span className={'chip ' + chip[0]}>{chip[1]}</span>
      </div>
      <MapView center={loc.pos} zoom={15} height={150} fitKey={loc.pos.join()} onPick={setLocManual}
        markers={[{ pos: loc.pos, emoji: '📍', kind: 'user' }]} />
      <div className="row between"><span className="muted">{t('gps.tap')}</span>
        <button className="linkbtn" type="button" onClick={locate}>↻ {t('gps.refresh')}</button></div>
    </div>
  )
}
