import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { issues } from '../data'
import { useApp } from '../store'
import { estimateEta } from '../services/sim'
import { resizeImage } from '../utils'
import ProviderCard from '../components/ProviderCard'
import LocationCard from '../components/LocationCard'
import { SkelCard } from '../components/Skeleton'

export default function Roadside() {
  const { t, L, ready, providers, loc, createRequest, toast } = useApp()
  const nav = useNavigate()
  const [i, setI] = useState('flat')
  const [notes, setNotes] = useState('')
  const [photo, setPhoto] = useState(null)
  const [sort, setSort] = useState('dist')
  const [pick, setPick] = useState(null)
  const [busy, setBusy] = useState(false)
  const [tried, setTried] = useState(false)

  const list = providers
    .filter(p => p.services.includes(i))
    .sort((a, b) => sort === 'rating' ? b.rating - a.rating : sort === 'price' ? (a.price?.[0] ?? 0) - (b.price?.[0] ?? 0) : a.dist - b.dist)
  const sel = list.find(p => p.id === pick) || list[0]
  const notesErr = i === 'other' && notes.trim().length < 5

  const onPhoto = async e => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    if (!f.type.startsWith('image/')) return toast(t('err.image'), 'bad')
    if (f.size > 10 * 1024 * 1024) return toast(t('err.size', { n: 10 }), 'bad')
    try { setPhoto(await resizeImage(f)) } catch { toast(t('err.image'), 'bad') }
  }

  const send = async () => {
    setTried(true)
    if (notesErr || !sel) return
    setBusy(true)
    try {
      const r = await createRequest({ domain: 'roadside', type: i, notes, photo, userPos: loc.pos, userAccuracy: loc.accuracy, providerId: sel.id })
      nav(`/track/${r.id}`)
    } catch {
      toast(t('err.generic'), 'bad')
      setBusy(false)
    }
  }

  return (
    <>
      <h2>{t('rd.title')}</h2>
      <div className="grid3">
        {issues.map(x => (<button key={x.id} className={'opt ' + (i === x.id ? 'sel amber' : '')} onClick={() => { setI(x.id); setPick(null) }}><i>{x.icon}</i>{L(x.label)}</button>))}
      </div>
      <textarea rows="3" className={tried && notesErr ? 'bad' : ''} placeholder={t('rd.describe')} value={notes} maxLength={300} onChange={e => setNotes(e.target.value)} />
      {tried && notesErr && <div className="err">{t('err.describe')}</div>}

      {photo ? (
        <div className="card row between"><img className="thumb" src={photo} alt="" /><button className="btn ghost danger" onClick={() => setPhoto(null)}>✕ {t('rd.removePhoto')}</button></div>
      ) : (
        <label className="upload">📷 {t('rd.addPhoto')}<input type="file" accept="image/*" capture="environment" hidden onChange={onPhoto} /></label>
      )}

      <LocationCard title={t('rd.loc')} />

      <div className="row between"><h3 style={{ margin: '14px 0 8px' }}>{t('rd.choose')}</h3>
        <select className="sort" value={sort} onChange={e => setSort(e.target.value)} aria-label={t('rd.sort')}>
          <option value="dist">{t('rd.byDist')}</option><option value="rating">{t('rd.byRating')}</option><option value="price">{t('rd.byPrice')}</option>
        </select></div>

      {!ready && <><SkelCard /><SkelCard /></>}
      {ready && list.length === 0 && <div className="card center muted">{t('rd.none')}</div>}
      {ready && list.map(p => (
        <ProviderCard key={p.id} p={p} eta={estimateEta(p.dist, 'roadside')} selected={sel?.id === p.id} onSelect={() => setPick(p.id)}>
          {p.price && <div className="muted full">💰 {p.price[0]} – {p.price[1]} {t('egp')}</div>}
        </ProviderCard>
      ))}

      <button className="btn big amber" onClick={send} disabled={busy || !sel}>{busy ? t('sending') : sel ? t('rd.request', { name: L(sel.name) }) : t('rd.find')}</button>
    </>
  )
}
