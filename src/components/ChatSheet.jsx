import { useEffect, useRef, useState } from 'react'
import Sheet from './Sheet'
import { useApp } from '../store'

export default function ChatSheet({ open, onClose, request, provider }) {
  const { t, L, sendMessage, requests } = useApp()
  const [text, setText] = useState('')
  const end = useRef(null)
  // read the live copy so replies show up
  const msgs = (requests.find(r => r.id === request?.id) || request)?.messages || []
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }) }, [msgs.length, open])
  if (!request || !provider) return null
  const send = e => {
    e.preventDefault()
    const v = text.trim()
    if (!v) return
    setText('')
    sendMessage(request.id, v)
  }
  return (
    <Sheet open={open} onClose={onClose} title={`💬 ${L(provider.name)}`}>
      <div className="chat">
        {msgs.length === 0 && <div className="muted center" style={{ padding: 20 }}>{t('chat.empty')}</div>}
        {msgs.map(m => <div key={m.id} className={'bubble ' + (m.from === 'user' ? 'me' : 'them')}>{m.text}</div>)}
        <div ref={end} />
      </div>
      <form className="row" onSubmit={send}>
        <input value={text} onChange={e => setText(e.target.value)} placeholder={t('chat.type')} style={{ margin: 0 }} maxLength={300} />
        <button className="btn" type="submit" disabled={!text.trim()}>{t('chat.send')}</button>
      </form>
    </Sheet>
  )
}
