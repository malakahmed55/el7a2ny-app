import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { caseTypes } from '../data'
import { useApp } from '../store'
import LocationCard from '../components/LocationCard'

export default function Sos() {
  const { t, L, loc, providers, createRequest, toast } = useApp()
  const nav = useNavigate()
  const [c, setC] = useState('medical')
  const [notes, setNotes] = useState('')
  const [busy, setBusy] = useState(false)
  const nearby = providers.filter(p => p.services.includes(c) && p.dist <= 5).length
  const gpsWarn = loc.status === 'denied' || loc.status === 'unavailable'

  const send = async () => {
    setBusy(true)
    try {
      const r = await createRequest({ domain: 'sos', type: c, notes, userPos: loc.pos, userAccuracy: loc.accuracy })
      nav(`/track/${r.id}`)
    } catch {
      toast(t('err.generic'), 'bad')
      setBusy(false)
    }
  }
  return (
    <>
      <h2>{t('sos.title')}</h2>
      <div className="grid3">
        {caseTypes.map(x => (<button key={x.id} className={'opt ' + (c === x.id ? 'sel' : '')} onClick={() => setC(x.id)}><i>{x.icon}</i>{L(x.label)}</button>))}
      </div>
      <LocationCard title={t('sos.loc')} />
      {gpsWarn && <div className="note">{t('gps.warn')}</div>}
      <textarea placeholder={t('sos.details')} rows="3" value={notes} maxLength={300} onChange={e => setNotes(e.target.value)} />
      <div className="note">{t('sos.note')} <b>{t('sos.nearby', { n: nearby })}</b></div>
      <button className="btn big red" onClick={send} disabled={busy}>{busy ? t('sending') : t('sos.send')}</button>
      <a className="btn big ghost" href="tel:123" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>📞 {t('home.call123')}</a>
    </>
  )
}
