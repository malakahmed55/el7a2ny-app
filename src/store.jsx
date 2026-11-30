import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { api } from './services/api'
import { isActive } from './services/sim'
import { dict } from './i18n'
import { autoReplies } from './data'
import { useStored } from './hooks'
import { uid } from './utils'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

export const DEFAULT_POS = [30.068, 31.329] // Nasr City – used when GPS is unavailable
const ADMIN_PIN = '1234' // demo only. Real auth must happen on the server.

export function AppProvider({ children }) {
  const [lang, setLang] = useStored('el7a2ny.lang', 'ar')
  const [snap, setSnap] = useState({ requests: [], applicants: [], providers: [] })
  const [ready, setReady] = useState(false)
  const [toasts, setToasts] = useState([])
  const [admin, setAdmin] = useState(() => {
    try { return sessionStorage.getItem('el7a2ny.admin') === '1' } catch { return false }
  })
  const [loc, setLoc] = useState({ pos: DEFAULT_POS, accuracy: null, status: 'loading' })
  const timers = useRef([])

  // language + direction
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const t = useCallback(
    (key, vars) => {
      let s = dict[lang]?.[key] ?? dict.ar[key] ?? key
      if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v)
      return s
    },
    [lang]
  )
  const L = useCallback(o => (o == null ? '' : typeof o === 'string' ? o : o[lang] ?? o.ar), [lang])

  // data
  const refresh = useCallback(async (fast = true) => {
    setSnap(await api.snapshot(fast))
  }, [])
  useEffect(() => {
    api.snapshot(false).then(s => {
      setSnap(s)
      setReady(true)
    })
    return () => timers.current.forEach(clearTimeout)
  }, [])

  // location
  const locate = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setLoc(l => ({ ...l, status: 'unavailable' }))
      return
    }
    setLoc(l => ({ ...l, status: 'loading' }))
    navigator.geolocation.getCurrentPosition(
      p => setLoc({ pos: [p.coords.latitude, p.coords.longitude], accuracy: Math.round(p.coords.accuracy), status: 'ok' }),
      err => setLoc(l => ({ ...l, status: err.code === 1 ? 'denied' : 'unavailable' })),
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 30000 }
    )
  }, [])
  useEffect(locate, [locate])
  const setLocManual = useCallback(pos => setLoc({ pos, accuracy: null, status: 'manual' }), [])

  // toasts
  const toast = useCallback((msg, type = 'info') => {
    const id = uid()
    setToasts(x => [...x, { id, msg, type }])
    timers.current.push(setTimeout(() => setToasts(x => x.filter(y => y.id !== id)), 3200))
  }, [])

  const run = useCallback(
    async fn => {
      const out = await fn()
      await refresh(true)
      return out
    },
    [refresh]
  )

  const actions = useMemo(
    () => ({
      createRequest: p => run(() => api.createRequest(p)),
      cancelRequest: id => run(() => api.cancelRequest(id)),
      completeRequest: id => run(() => api.completeRequest(id)),
      skipAhead: id => run(() => api.skipAhead(id)),
      rateRequest: (id, r, c) => run(() => api.rateRequest(id, r, c)),
      registerApplicant: f => run(() => api.registerApplicant(f)),
      reviewApplicant: (id, s) => run(() => api.reviewApplicant(id, s)),
      sendMessage: async (id, text) => {
        await run(() => api.sendMessage(id, 'user', text))
        // demo provider reply
        timers.current.push(
          setTimeout(async () => {
            const pool = autoReplies[lang] || autoReplies.ar
            await run(() => api.sendMessage(id, 'provider', pool[Math.floor(Math.random() * pool.length)]))
          }, 1400 + Math.random() * 1200)
        )
      },
      resetDemo: async () => {
        await api.reset()
        await refresh(false)
        toast('✓', 'ok')
      },
    }),
    [run, lang, refresh, toast]
  )

  const loginAdmin = pin => {
    if (pin !== ADMIN_PIN) return false
    try { sessionStorage.setItem('el7a2ny.admin', '1') } catch { /* ignore */ }
    setAdmin(true)
    return true
  }
  const logoutAdmin = () => {
    try { sessionStorage.removeItem('el7a2ny.admin') } catch { /* ignore */ }
    setAdmin(false)
  }

  const providerById = useCallback(id => snap.providers.find(p => p.id === id) || null, [snap.providers])
  const activeRequest = snap.requests.find(r => isActive(r)) || null

  const value = {
    lang, setLang, t, L, ready,
    requests: snap.requests, applicants: snap.applicants, providers: snap.providers,
    providerById, activeRequest,
    loc, locate, setLocManual,
    toast, toasts,
    admin, loginAdmin, logoutAdmin,
    ...actions,
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
