import { useEffect, useMemo, useState } from 'react'
import MapView from '../components/MapView'
import Autocomplete from '../components/Autocomplete'
import { useApp } from '../store'
import { findPlace, lines, planRoute } from '../transit'
import { fmtKm } from '../utils'

export default function Transport() {
  const { t, L, lang, loc } = useApp()
  const [fromT, setFromT] = useState('مدينة نصر')
  const [toT, setToT] = useState('جامعة القاهرة')
  const [fromP, setFromP] = useState(() => findPlace('مدينة نصر'))
  const [toP, setToP] = useState(() => findPlace('جامعة القاهرة'))
  const [mode, setMode] = useState('fastest')
  const [res, setRes] = useState(null)
  const [err, setErr] = useState({})

  const search = (a = fromP || findPlace(fromT), b = toP || findPlace(toT)) => {
    const e = { from: !a, to: !b }
    setErr(e)
    if (e.from || e.to) return setRes(null)
    if (a.id === b.id) return setErr({ same: true })
    setRes({ from: a, to: b, fastest: planRoute(a, b, 'fastest'), fewest: planRoute(a, b, 'fewest') })
  }
  useEffect(() => { search() }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const useMine = () => {
    const p = { id: 'me', name: { ar: 'موقعي الحالي', en: 'My location' }, pos: loc.pos }
    setFromP(p); setFromT(L(p.name))
  }
  const swap = () => { setFromT(toT); setToT(fromT); setFromP(toP); setToP(fromP) }

  const r = res && res[mode]
  const mapProps = useMemo(() => {
    if (!r) return null
    const markers = [
      { pos: res.from.pos, emoji: '🟢', kind: 'dest', label: L(res.from.name) },
      { pos: res.to.pos, emoji: '🏁', kind: 'dest', label: L(res.to.name) },
    ]
    const ls = []
    if (r.walkOnly) ls.push({ path: r.path, color: '#6b7280', dashed: true })
    else {
      ls.push({ path: [res.from.pos, r.startStation.pos], color: '#6b7280', dashed: true, weight: 4 })
      ls.push({ path: [r.endStation.pos, res.to.pos], color: '#6b7280', dashed: true, weight: 4 })
      r.legs.forEach(l => ls.push({ path: l.path, color: lines[l.line].color }))
      markers.push({ pos: r.startStation.pos, emoji: '🚇', kind: 'station' }, { pos: r.endStation.pos, emoji: '🚇', kind: 'station' })
    }
    return { markers, lines: ls }
  }, [r, res, lang]) // eslint-disable-line react-hooks/exhaustive-deps

  const lineBadge = n => <span className="lbadge" style={{ background: lines[n].color }}>{n}</span>

  return (
    <>
      <h2>{t('tr.title')}</h2>
      <div className="card planner">
        <Autocomplete label={t('tr.from')} value={fromT} onChange={setFromT} onPick={setFromP} invalid={err.from}
          extra={<button type="button" className="iconbtn" title={t('tr.mine')} onClick={useMine}>🎯</button>} />
        <div className="center"><button type="button" className="iconbtn" onClick={swap} title={t('tr.swap')}>⇅</button></div>
        <Autocomplete label={t('tr.to')} value={toT} onChange={setToT} onPick={setToP} invalid={err.to} />
        {(err.from || err.to) && <div className="err">{t('tr.notfound')}</div>}
        {err.same && <div className="err">{t('tr.same')}</div>}
        <button className="btn teal" onClick={() => search()}>{t('tr.search')}</button>
      </div>

      {res && <>
        <div className="seg">
          <button className={mode === 'fastest' ? 'on' : ''} onClick={() => setMode('fastest')}>⚡ {t('tr.fastest')} · {res.fastest.minutes} {t('min')}</button>
          <button className={mode === 'fewest' ? 'on' : ''} onClick={() => setMode('fewest')}>🔁 {t('tr.fewest')} · {res.fewest.minutes} {t('min')}</button>
        </div>
        <div className="stats">
          <div><b>{r.minutes}</b><small>{t('min')}</small></div><div><b>{r.transfers}</b><small>{t('tr.transfers')}</small></div>
          <div><b>{fmtKm(r.km, lang)}</b><small>{t('tr.distance')}</small></div><div><b>{r.fare ? `${r.fare} ${t('egp')}` : '—'}</b><small>{t('tr.cost')}</small></div>
        </div>
        <MapView center={res.from.pos} height={210} fitKey={res.from.id + res.to.id + mode} {...mapProps} />
        {r.walkOnly && <div className="note">🚶 {t('tr.walkOnly')}</div>}
        {r.farWalk && <div className="note">🚶 {t('tr.far')}</div>}
        <ul className="timeline">
          {r.steps.map((s, k) => (
            <li key={k}>
              {s.kind === 'walk' && <><span>🚶</span><div><b>{t('tr.walkTo', { name: L(s.toName) })}</b><div className="muted">{t('tr.walkMeta', { m: s.minutes, d: fmtKm(s.km, lang) })}</div></div></>}
              {s.kind === 'ride' && <><span>🚇</span><div><b>{lineBadge(s.line)} {t('tr.rideTo', { name: L(s.to.name) })}</b><div className="muted">{t('tr.rideMeta', { from: L(s.from.name), n: s.stops, m: s.minutes })}</div></div></>}
              {s.kind === 'transfer' && <><span>🔁</span><div><b>{t('tr.transferAt', { name: L(s.station.name) })}</b><div className="muted">{lineBadge(s.line)} {L(lines[s.line].name)}</div></div></>}
            </li>
          ))}
        </ul>
        <div className="note">{t('tr.demoNote')}</div>
      </>}
    </>
  )
}
