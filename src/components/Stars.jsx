import { useState } from 'react'
export default function Stars({ value = 0, onChange, readOnly = false }) {
  const [hover, setHover] = useState(0)
  const shown = hover || value
  return (
    <div className="stars" role={readOnly ? 'img' : 'radiogroup'} aria-label={`${value}/5`}>
      {[1, 2, 3, 4, 5].map(n => (
        <button key={n} type="button" disabled={readOnly} className={n <= shown ? 'on' : ''}
          onMouseEnter={() => !readOnly && setHover(n)} onMouseLeave={() => setHover(0)}
          onClick={() => onChange && onChange(n)} aria-label={String(n)}>{n <= shown ? '★' : '☆'}</button>
      ))}
    </div>
  )
}
