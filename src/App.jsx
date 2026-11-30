import { useEffect } from 'react'
import { Routes, Route, NavLink, Navigate, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Sos from './pages/Sos'
import Track from './pages/Track'
import Roadside from './pages/Roadside'
import Transport from './pages/Transport'
import Register from './pages/Register'
import Admin from './pages/Admin'
import Toasts from './components/Toasts'
import { useApp } from './store'
import { useNow } from './hooks'
import { computeTrack } from './services/sim'
import { typeInfo } from './data'

function ActiveBanner() {
  const { activeRequest: r, t, L } = useApp()
  const { pathname } = useLocation()
  const now = useNow(1000)
  if (!r || pathname.startsWith('/track')) return null
  const tr = computeTrack(r, now)
  const info = typeInfo(r.type)
  return (
    <Link to={`/track/${r.id}`} className="banner">
      <span>{info.icon}</span>
      <div className="grow"><b>{t('banner.title')}</b><div>{L(info.label)} · {t('st.' + tr.key)}{tr.idx >= 2 && tr.idx < 4 ? ` · ${t('banner.eta', { n: tr.etaMin })}` : ''}</div></div>
      <span>{t('banner.open')} ›</span>
    </Link>
  )
}

export default function App() {
  const { t, lang, setLang } = useApp()
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <div className="app">
      <header className="top">
        <Link to="/" className="logo">{t('app.name')} <small>El7a2ny</small></Link>
        <button className="langbtn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} aria-label="language">{lang === 'ar' ? 'EN' : 'ع'}</button>
      </header>
      <main>
        <div key={pathname} className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sos" element={<Sos />} />
            <Route path="/track" element={<Track />} />
            <Route path="/track/:id" element={<Track />} />
            <Route path="/roadside" element={<Roadside />} />
            <Route path="/transport" element={<Transport />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
      <ActiveBanner />
      <Toasts />
      <nav className="bottom">
        <NavLink to="/" end><i>🏠</i>{t('nav.home')}</NavLink>
        <NavLink to="/sos"><i>🆘</i>{t('nav.sos')}</NavLink>
        <NavLink to="/roadside"><i>🚗</i>{t('nav.roadside')}</NavLink>
        <NavLink to="/transport"><i>🚇</i>{t('nav.transport')}</NavLink>
        <NavLink to="/register"><i>👤</i>{t('nav.provider')}</NavLink>
      </nav>
    </div>
  )
}
