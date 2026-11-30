import { useState } from 'react'
import { serviceKinds } from '../data'
import { useApp } from '../store'
import { fmtAgo, fmtSize } from '../utils'
import { SkelCard } from '../components/Skeleton'

const BASE_APPROVED = 12 // pre-existing approved providers in the demo

function Gate() {
  const { t, loginAdmin } = useApp()
  const [pin, setPin] = useState('')
  const [bad, setBad] = useState(false)
  const go = e => {
    e.preventDefault()
    if (!loginAdmin(pin)) { setBad(true); setPin('') }
  }
  return (
    <form className="card center" onSubmit={go}>
      <div className="big-emoji">🛡️</div><h2>{t('ad.login')}</h2>
      <input type="password" inputMode="numeric" value={pin} className={bad ? 'bad' : ''} onChange={e => { setPin(e.target.value); setBad(false) }} placeholder={t('ad.pin')} dir="ltr" style={{ textAlign: 'center' }} autoFocus />
      {bad && <div className="err">{t('ad.wrong')}</div>}
      <button className="btn big" type="submit">{t('ad.enter')}</button>
      <div className="muted" style={{ marginTop: 8 }}>{t('ad.demoPin')}</div>
    </form>
  )
}

export default function Admin() {
  const { t, L, lang, ready, admin, logoutAdmin, applicants, requests, reviewApplicant, toast, resetDemo } = useApp()
  const [tab, setTab] = useState('pending')
  if (!admin) return <Gate />
  if (!ready) return <><h2>{t('ad.title')}</h2><SkelCard /><SkelCard /></>

  const count = s => applicants.filter(a => a.state === s).length
  const today = requests.filter(r => new Date(r.createdAt).toDateString() === new Date().toDateString()).length
  const shown = applicants.filter(a => tab === 'all' || a.state === tab)
  const review = async (a, state) => {
    await reviewApplicant(a.id, state)
    toast(t('ad.done.' + state, { name: a.name }), state === 'approved' ? 'ok' : 'info')
  }

  return (
    <>
      <div className="row between"><h2>{t('ad.title')}</h2><button className="linkbtn" onClick={logoutAdmin}>{t('ad.logout')}</button></div>
      <div className="stats">
        <div><b>{count('pending')}</b><small>{t('ad.pending')}</small></div>
        <div><b>{BASE_APPROVED + count('approved')}</b><small>{t('ad.approved')}</small></div>
        <div><b>{today}</b><small>{t('ad.today')}</small></div>
        <div><b>0</b><small>{t('ad.complaints')}</small></div>
      </div>
      <div className="seg">
        {['pending', 'approved', 'rejected', 'all'].map(s => (
          <button key={s} className={tab === s ? 'on' : ''} onClick={() => setTab(s)}>{t('ad.tab.' + s)}{s !== 'all' ? ` (${count(s)})` : ''}</button>
        ))}
      </div>
      {shown.length === 0 && <div className="card center muted">{t('ad.empty')}</div>}
      {shown.map(p => (
        <div key={p.id} className="card">
          <div className="row between"><b>{p.name}</b>
            <span className={'chip ' + (p.state === 'approved' ? 'ok' : p.state === 'rejected' ? 'bad' : 'warn')}>{t('ad.' + p.state)}</span></div>
          <div className="muted">{p.kinds.map(k => L(serviceKinds.find(s => s.id === k)?.label)).join(' + ')} · <span dir="ltr">{p.phone}</span> · {fmtAgo(p.createdAt, lang)}</div>
          {p.vehicle && <div className="muted">🚗 {p.vehicle}</div>}
          <div className="docs">{p.docs.map((d, k) => <span key={k} className="doc">📎 {d.name} · {fmtSize(d.size)}</span>)}</div>
          <div className="row">
            {p.state !== 'approved' && <button className="btn ok" onClick={() => review(p, 'approved')}>{t('ad.approve')}</button>}
            {p.state !== 'rejected' && <button className="btn ghost danger" onClick={() => review(p, 'rejected')}>{t('ad.reject')}</button>}
            {p.state !== 'pending' && <button className="btn ghost" onClick={() => review(p, 'pending')}>{t('ad.reopen')}</button>}
          </div>
        </div>
      ))}
      <button className="linkbtn" style={{ marginTop: 18 }} onClick={resetDemo}>↺ {t('ad.reset')}</button>
    </>
  )
}
