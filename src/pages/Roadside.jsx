import { useState } from 'react'
import { issues, mechanic } from '../data'
import ProviderCard from '../components/ProviderCard'
export default function Roadside() {
  const [i, setI] = useState('flat'); const [sent, setSent] = useState(false)
  if (sent) return (<>
    <h2>تم قبول طلبك</h2>
    <ProviderCard p={mechanic}/>
    <div className="card"><div className="row between"><span>السعر المتوقع</span><b>150 – 250 جنيه</b></div><div className="muted">الدفع تجريبي فقط حاليًا</div></div>
    <div className="card"><b>قيّم الخدمة بعد ما تخلص</b><div className="stars">☆☆☆☆☆</div></div>
    <button className="btn ghost" onClick={()=>setSent(false)}>رجوع</button></>)
  return (
    <>
      <h2>عطل في العربية؟</h2>
      <div className="grid3">
        {issues.map(x=>(<button key={x.id} className={'opt '+(i===x.id?'sel amber':'')} onClick={()=>setI(x.id)}><i>{x.icon}</i>{x.label}</button>))}
      </div>
      <textarea rows="3" placeholder="اوصف المشكلة"/>
      <div className="upload">📷 ضيف صورة (اختياري)</div>
      <div className="card gps"><span>📍</span><div><b>موقع العربية</b><div className="muted">الموقع الحالي</div></div></div>
      <button className="btn big amber" onClick={()=>setSent(true)}>دوّر على مساعدة</button>
    </>
  )
}
