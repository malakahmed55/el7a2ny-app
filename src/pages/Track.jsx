import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import MapView from '../components/MapView'
import Stepper from '../components/Stepper'
import ProviderCard from '../components/ProviderCard'
import ChatSheet from '../components/ChatSheet'
import { Confirm } from '../components/Sheet'
import Stars from '../components/Stars'
import { SkelCard } from '../components/Skeleton'
import { useApp } from '../store'
import { useNow } from '../hooks'
import { computeTrack } from '../services/sim'
import { typeInfo } from '../data'
import { bezierPath, fmtKm } from '../utils'
import { statusChip } from './Home'

const KEYS = ['sent', 'searching', 'accepted', 'on_way', 'arrived', 'completed']

export default function Track() {
  const { id } = useParams()
  const nav = useNavigate()
  const { t, L, lang, ready, requests, activeRequest, providerById, cancelRequest, completeRequest, rateRequest, skipAhead, toast } = useApp()
  const now = useNow(1000)
  const [chat, setChat] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [stars, setStars] = useState(0)
  const [comment, setComment] = useState('')

  if (!ready) return <><h2>{t('track.title')}</h2><SkelCard /><SkelCard /></>
  const req = id ? requests.find(r => r.id === id) : activeRequest
  if (!req) {
    return (
      <div className="card center">
        <div className="big-emoji">🛰️</div>
        <h2>{t(id ? 'track.notfound' : 'track.empty')}</h2>
        <div className="row"><Link to="/sos" className="btn red" style={{ flex: 1, textAlign: 'center', textDecoration: 'none' }}>{t('home.tileSos')}</Link>
          <Link to="/roadside" className="btn ghost" style={{ textAlign: 'center', textDecoration: 'none' }}>{t('home.tileRoad')}</Link></div>
      </div>
    )
  }

  const tr = computeTrack(req, now)
  const provider = providerById(req.providerId)
  const info = typeInfo(req.type)
  const searching = tr.idx >= 0 && tr.idx < 2
  const radiusM = 800 + tr.searchProgress * (req.searchRadiusKm * 1000 - 800)
  const remainingKm = req.distKm * (1 - tr.progress)

  const markers = [{ pos: req.userPos, emoji: '📍', kind: 'user', label: t('track.you') }]
  if (tr.providerPos && provider) markers.push({ pos: tr.providerPos, emoji: req.domain === 'sos' ? '🚑' : '🚗', kind: 'provider', label: L(provider.name) })
  const lines = tr.hasProvider && tr.idx < 4 ? [{ path: bezierPath(req.providerStart, req.userPos), color: '#1D2B53', dashed: true, weight: 4 }] : []

  const doCancel = async () => {
    setConfirm(false)
    await cancelRequest(req.id)
    toast(t('track.cancelled'), 'info')
  }
  const submitRating = async () => {
    await rateRequest(req.id, stars, comment)
    toast(t('track.thanks'), 'ok')
  }

  return (
    <>
      <div className="row between"><h2>{info.icon} {L(info.label)}</h2><span className={'chip ' + statusChip(tr)}>{t('st.' + tr.key)}</span></div>

      <MapView center={req.userPos} height={260} fitKey={req.id + String(tr.hasProvider)} markers={markers} lines={lines}
        circle={searching ? { pos: req.userPos, radiusM } : null} />

      {tr.key === 'cancelled' ? (
        <div className="card center"><div className="big-emoji">🚫</div><b>{t('track.cancelled')}</b>
          <div className="row" style={{ marginTop: 10 }}><button className="btn" style={{ flex: 1 }} onClick={() => nav(req.domain === 'sos' ? '/sos' : '/roadside')}>{t('track.again')}</button></div></div>
      ) : (
        <>
          <Stepper steps={KEYS.map(k => t('st.' + k))} current={tr.idx === 5 ? 6 : tr.idx} />

          {searching && (
            <div className="card center"><div className="pulse" />{t('track.searching')}
              <div className="muted">{t('track.radius', { n: Math.round(radiusM / 100) / 10 })}{req.searchRadiusKm > 5 && tr.searchProgress > 0.6 ? ` · ${t('track.expanded')}` : ''}</div></div>
          )}

          {tr.hasProvider && provider && (
            <ProviderCard p={provider} eta={tr.etaMin} dist={Math.max(0.05, remainingKm)} onChat={tr.idx < 5 ? () => setChat(true) : undefined} />
          )}

          {tr.idx === 3 && <div className="note">🚗 {t('track.onway', { n: tr.etaMin })} · {fmtKm(Math.max(0.05, remainingKm), lang)}</div>}
          {tr.idx === 2 && <div className="note">✅ {t('track.accepted')}</div>}
          {tr.idx === 4 && <div className="note ok">📍 {t('track.arrived')}</div>}

          {req.price && tr.hasProvider && (
            <div className="card"><div className="row between"><span>{t('rd.price')}</span><b>{req.price[0]} – {req.price[1]} {t('egp')}</b></div><div className="muted">{t('rd.demoPay')}</div></div>
          )}
          {(req.notes || req.photo) && (
            <div className="card">{req.notes && <div>📝 {req.notes}</div>}{req.photo && <img className="thumb" src={req.photo} alt="" />}</div>
          )}

          {tr.idx === 4 && <button className="btn big ok" onClick={() => completeRequest(req.id)}>✓ {t('track.markDone')}</button>}

          {tr.idx === 5 && (
            <div className="card center">
              <b>{req.rating ? t('track.thanks') : t('track.rate')}</b>
              <Stars value={req.rating || stars} readOnly={!!req.rating} onChange={setStars} />
              {!req.rating && <>
                <textarea rows="2" placeholder={t('track.comment')} value={comment} maxLength={200} onChange={e => setComment(e.target.value)} />
                <button className="btn big" disabled={!stars} onClick={submitRating}>{t('track.submitRating')}</button></>}
            </div>
          )}

          {tr.idx < 5 && (
            <div className="row">
              {tr.idx < 4 && <button className="btn ghost" onClick={() => skipAhead(req.id)}>⏩ {t('track.skip')}</button>}
              {tr.idx < 4 && <button className="btn ghost danger" onClick={() => setConfirm(true)}>{t('track.cancel')}</button>}
            </div>
          )}
        </>
      )}

      <ChatSheet open={chat} onClose={() => setChat(false)} request={req} provider={provider} />
      <Confirm open={confirm} danger title={t('track.cancelTitle')} text={t('track.cancelText')} yes={t('track.cancelYes')} no={t('track.keep')} onYes={doCancel} onNo={() => setConfirm(false)} />
    </>
  )
}
