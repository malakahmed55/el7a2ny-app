import { Link } from 'react-router-dom'
import { useApp } from '../store'
import { useNow } from '../hooks'
import { computeTrack } from '../services/sim'
import { typeInfo } from '../data'
import { fmtAgo } from '../utils'
import { SkelCard } from '../components/Skeleton'

export function statusChip(tr) {
  if (tr.key === 'cancelled') return 'bad'
  if (tr.key === 'completed') return 'ok'
  return 'warn'
}

export default function Home() {
  const { t, L, lang, ready, requests, providerById } = useApp()
  const now = useNow(2000)
  return (
    <>
      <section className="hero">
        <h1>{t('app.name')}</h1><p>{t('home.tagline')}</p>
        <Link to="/sos" className="sos-big">SOS</Link><small>{t('home.sosHint')}</small>
      </section>
      <div className="note">⚠️ {t('home.notice')} <b>123</b> · <a href="tel:123">{t('home.call123')}</a></div>
      <h3>{t('home.services')}</h3>
      <div className="grid2">
        <Link to="/sos" className="tile t-red"><i>🚑</i><b>{t('home.tileSos')}</b><small>{t('home.tileSosSub')}</small></Link>
        <Link to="/roadside" className="tile t-amber"><i>🔧</i><b>{t('home.tileRoad')}</b><small>{t('home.tileRoadSub')}</small></Link>
        <Link to="/transport" className="tile t-teal"><i>🚇</i><b>{t('home.tileTransport')}</b><small>{t('home.tileTransportSub')}</small></Link>
        <Link to="/admin" className="tile t-navy"><i>🛡️</i><b>{t('home.tileAdmin')}</b><small>{t('home.tileAdminSub')}</small></Link>
      </div>
      <h3>{t('home.recent')}</h3>
      {!ready && <><SkelCard /><SkelCard /></>}
      {ready && requests.length === 0 && <div className="card center muted">{t('home.none')}</div>}
      {ready && requests.slice(0, 5).map(r => {
        const tr = computeTrack(r, now)
        const info = typeInfo(r.type)
        const p = providerById(r.providerId)
        return (
          <Link key={r.id} to={`/track/${r.id}`} className="card linkcard">
            <div className="row between"><b>{info.icon} {L(info.label)}</b><span className={'chip ' + statusChip(tr)}>{t('st.' + tr.key)}</span></div>
            <div className="muted">{fmtAgo(r.createdAt, lang)}{p ? ` · ${L(p.name)}` : ''}{Array.isArray(r.price) ? ` · ${r.price[0]}–${r.price[1]} ${t('egp')}` : r.price ? ` · ${r.price} ${t('egp')}` : ''}</div>
          </Link>
        )
      })}
    </>
  )
}
