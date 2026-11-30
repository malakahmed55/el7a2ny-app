import { useEffect } from 'react'
import { useApp } from '../store'

export default function Sheet({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return
    const k = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
        <div className="row between"><h3 style={{ margin: 0 }}>{title}</h3><button className="x" onClick={onClose} aria-label="close">✕</button></div>
        {children}
      </div>
    </div>
  )
}

export function Confirm({ open, title, text, yes, no, danger, onYes, onNo }) {
  return (
    <Sheet open={open} onClose={onNo} title={title}>
      <p className="muted" style={{ fontSize: 15 }}>{text}</p>
      <div className="row">
        <button className={'btn ' + (danger ? 'red' : '')} style={{ flex: 1 }} onClick={onYes}>{yes}</button>
        <button className="btn ghost" onClick={onNo}>{no}</button>
      </div>
    </Sheet>
  )
}
