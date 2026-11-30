import { useState } from 'react'
import MapMock from '../components/MapMock'
import { route } from '../data'
export default function Transport() {
  const [go, setGo] = useState(true)
  return (
    <>
      <h2>خطط مشوارك</h2>
      <div className="card planner">
        <label>من<input defaultValue="مدينة نصر"/></label>
        <label>إلى<input defaultValue="جامعة القاهرة"/></label>
        <button className="btn teal" onClick={()=>setGo(true)}>ابحث عن أحسن طريق</button>
      </div>
      {go && <>
        <div className="stats">
          <div><b>{route.eta}</b><small>دقيقة</small></div><div><b>{route.transfers}</b><small>تبديل</small></div>
          <div><b>{route.distance}</b><small>مسافة</small></div><div><b>{route.cost}</b><small>تكلفة</small></div>
        </div>
        <MapMock showProvider={false} route height={180}/>
        <ul className="timeline">{route.steps.map((s,i)=>(<li key={i}><span>{s.mode}</span><div><b>{s.title}</b><div className="muted">{s.meta}</div></div></li>))}</ul>
        <div className="note">البيانات تجريبية لعدد محدود من الخطوط.</div>
      </>}
    </>
  )
    }
