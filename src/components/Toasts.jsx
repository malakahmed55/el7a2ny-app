import { useApp } from '../store'
export default function Toasts() {
  const { toasts } = useApp()
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map(x => <div key={x.id} className={'toast ' + x.type}>{x.msg}</div>)}
    </div>
  )
}
