import { useState } from 'react'
import { serviceKinds } from '../data'
import { useApp } from '../store'
import { useStored } from '../hooks'
import { fmtSize, isEgyptPhone } from '../utils'

const NEEDS_VEHICLE = ['driver', 'tow', 'mechanic', 'flat', 'battery', 'fuel']
const OK_TYPES = ['application/pdf', 'image/jpeg', 'image/png']
const MAX_MB = 5

export default function Register() {
  const { t, L, lang, applicants, registerApplicant, toast } = useApp()
  const [mine, setMine] = useStored('el7a2ny.myApplicant', null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [kinds, setKinds] = useState([])
  const [vehicle, setVehicle] = useState('')
  const [docs, setDocs] = useState([])
  const [tried, setTried] = useState(false)
  const [busy, setBusy] = useState(false)
  const [dup, setDup] = useState(false)

  const me = mine && applicants.find(a => a.id === mine)
  if (me) {
    const s = me.state
    return (
      <div className="card center">
        <div className="big-emoji">{s === 'approved' ? '✅' : s === 'rejected' ? '❌' : '⏳'}</div>
        <h2>{t('rg.status.' + s)}</h2>
        <p className="muted">{t('rg.statusText.' + s)}</p>
        <span className={'chip ' + (s === 'approved' ? 'ok' : s === 'rejected' ? 'bad' : 'warn')}>{t('ad.' + s)}</span>
        <div className="row" style={{ marginTop: 14 }}><button className="btn ghost" onClick={() => setMine(null)}>{t('rg.new')}</button></div>
      </div>
    )
  }

  const toggle = id => setKinds(k => (k.includes(id) ? k.filter(x => x !== id) : [...k, id]))
  const needsVehicle = kinds.some(k => NEEDS_VEHICLE.includes(k))
  const errs = {
    name: name.trim().length < 3,
    phone: !isEgyptPhone(phone) || dup,
    kinds: kinds.length === 0,
    docs: docs.length === 0,
    vehicle: needsVehicle && vehicle.trim().length < 3,
  }
  const invalid = Object.values(errs).some(Boolean)

  const onFiles = e => {
    const files = [...(e.target.files || [])]
    e.target.value = ''
    const added = []
    for (const f of files) {
      if (!OK_TYPES.includes(f.type)) { toast(t('err.fileType'), 'bad'); continue }
      if (f.size > MAX_MB * 1024 * 1024) { toast(t('err.size', { n: MAX_MB }), 'bad'); continue }
      added.push({ name: f.name, size: f.size })
    }
    setDocs(d => [...d, ...added].slice(0, 6))
  }

  const submit = async () => {
    setTried(true)
    if (invalid) return
    setBusy(true)
    try {
      const a = await registerApplicant({ name, phone, kinds, docs, vehicle })
      setMine(a.id)
    } catch (e) {
      if (e.message === 'duplicate_phone') setDup(true)
      else toast(t('err.generic'), 'bad')
      setBusy(false)
    }
  }
  const show = k => tried && errs[k]

  return (
    <>
      <h2>{t('rg.title')}</h2>
      <label className="field">{t('rg.name')}<input value={name} className={show('name') ? 'bad' : ''} onChange={e => setName(e.target.value)} maxLength={60} />
        {show('name') && <span className="err">{t('err.name')}</span>}</label>
      <label className="field">{t('rg.phone')}<input value={phone} dir="ltr" inputMode="tel" placeholder="01xxxxxxxxx" className={show('phone') ? 'bad' : ''} onChange={e => { setPhone(e.target.value); setDup(false) }} />
        {show('phone') && <span className="err">{dup ? t('err.dupPhone') : t('err.phone')}</span>}</label>

      <b>{t('rg.kind')}</b>
      <div className="chips">{serviceKinds.map(x => (<button type="button" key={x.id} className={'chipbtn ' + (kinds.includes(x.id) ? 'on' : '')} onClick={() => toggle(x.id)}>{L(x.label)}</button>))}</div>
      {show('kinds') && <div className="err">{t('err.kinds')}</div>}

      {needsVehicle && <label className="field">{t('rg.vehicle')}<input value={vehicle} className={show('vehicle') ? 'bad' : ''} placeholder={t('rg.vehiclePh')} onChange={e => setVehicle(e.target.value)} maxLength={80} />
        {show('vehicle') && <span className="err">{t('err.vehicle')}</span>}</label>}

      <b>{t('rg.docs')}</b>
      <label className={'upload' + (show('docs') ? ' bad' : '')}>📄 {t('rg.upload')}<input type="file" hidden multiple accept=".pdf,.jpg,.jpeg,.png" onChange={onFiles} /></label>
      {show('docs') && <div className="err">{t('err.docs')}</div>}
      <div className="docs">{docs.map((d, k) => (<span key={k} className="doc">📎 {d.name} · {fmtSize(d.size)} <button type="button" className="x" onClick={() => setDocs(docs.filter((_, j) => j !== k))} aria-label="remove">✕</button></span>))}</div>

      <button className="btn big red" onClick={submit} disabled={busy}>{busy ? t('sending') : t('rg.send')}</button>
    </>
  )
}
