import { useApp } from '../store'
import { fmtKm } from '../utils'

/** Provider summary. `eta`/`dist` override the provider's own numbers (live tracking). */
export default function ProviderCard({ p, eta, dist, onChat, children, selected, onSelect }) {
  const { t, L, lang } = useApp()
  const D = dist ?? p.dist
  return (
    <div className={'card provider' + (selected ? ' picked' : '')} onClick={onSelect} style={onSelect ? { cursor: 'pointer' } : undefined}>
      <div className="avatar">{L(p.name)[0]}</div>
      <div className="grow">
        <b>{L(p.name)}</b>{p.isNew && <span className="chip ok" style={{ marginInlineStart: 6 }}>{t('new')}</span>}
        <div className="muted">{L(p.kind)}</div>
        <div className="muted">⭐ {p.rating} · {p.jobs} {t('jobs')} · {fmtKm(D, lang)}</div>
        <div className="muted">{L(p.car)} · {p.plate}</div>
      </div>
      {eta != null && <div className="eta"><b>{eta}</b><small>{t('min')}</small></div>}
      {children}
      {onChat && (
        <div className="row full">
          <a className="btn ghost" href={`tel:${p.phone}`} style={{ textAlign: 'center', textDecoration: 'none' }}>📞 {t('call')}</a>
          <button className="btn ghost" onClick={onChat}>💬 {t('message')}</button>
        </div>
      )}
    </div>
  )
}
