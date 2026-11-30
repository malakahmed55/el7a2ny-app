import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Sos from './pages/Sos'
import Track from './pages/Track'
import Roadside from './pages/Roadside'
import Transport from './pages/Transport'
import Register from './pages/Register'
import Admin from './pages/Admin'

export default function App() {
  return (
    <div className="app">
      <header className="top"><span className="logo">إلحقني <small>El7a2ny</small></span></header>
      <main>
        <Routes>
          <Route path="/" element={<Home/>}/><Route path="/sos" element={<Sos/>}/>
          <Route path="/track" element={<Track/>}/><Route path="/roadside" element={<Roadside/>}/>
          <Route path="/transport" element={<Transport/>}/><Route path="/register" element={<Register/>}/>
          <Route path="/admin" element={<Admin/>}/>
        </Routes>
      </main>
      <nav className="bottom">
        <NavLink to="/" end><i>🏠</i>الرئيسية</NavLink>
        <NavLink to="/sos"><i>🆘</i>طوارئ</NavLink>
        <NavLink to="/roadside"><i>🚗</i>أعطال</NavLink>
        <NavLink to="/transport"><i>🚇</i>مواصلات</NavLink>
        <NavLink to="/register"><i>👤</i>مقدم خدمة</NavLink>
      </nav>
    </div>
  )
}
