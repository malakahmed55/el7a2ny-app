import { useEffect, useRef, useState } from 'react'
import { searchPlaces } from '../transit'
import { useApp } from '../store'

/** Text input with a place suggestion dropdown. onChange(text), onPick(place|null). */
export default function Autocomplete({ label, value, onChange, onPick, extra, invalid }) {
  const { lang, L, t } = useApp()
  const [open, setOpen] = useState(false)
  const [hi, setHi] = useState(0)
  const box = useRef(null)
  const items = open ? searchPlaces(value, lang) : []

  useEffect(() => {
    const out = e => box.current && !box.current.contains(e.target) && setOpen(false)
    document.addEventListener('mousedown', out)
    document.addEventListener('touchstart', out)
    return () => { document.removeEventListener('mousedown', out); document.removeEventListener('touchstart', out) }
  }, [])

  const pick = p => { onChange(L(p.name)); onPick(p); setOpen(false) }
  const key = e => {
    if (!items.length) return
    if (e.key === 'ArrowDown') { e.preventDefault(); setHi(h => (h + 1) % items.length) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHi(h => (h - 1 + items.length) % items.length) }
    else if (e.key === 'Enter') { e.preventDefault(); pick(items[hi]) }
    else if (e.key === 'Escape') setOpen(false)
  }
  return (
    <div className="ac" ref={box}>
      <label>{label}
        <div className="row" style={{ gap: 6 }}>
          <input value={value} className={invalid ? 'bad' : ''} onChange={e => { onChange(e.target.value); onPick(null); setOpen(true); setHi(0) }}
            onFocus={() => setOpen(true)} onKeyDown={key} autoComplete="off" />
          {extra}
        </div>
      </label>
      {items.length > 0 && (
        <ul className="ac-list">
          {items.map((p, i) => (
            <li key={p.id} className={i === hi ? 'hi' : ''} onMouseDown={e => { e.preventDefault(); pick(p) }}>
              <span>{p.station ? '🚇' : '📍'}</span>{L(p.name)}<small>{p.station ? t('tr.station') : t('tr.place')}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
