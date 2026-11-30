import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { caseTypes } from '../data'
export default function Sos() {
  const [c, setC] = useState('medical'); const nav = useNavigate()
  return (
    <>
      <h2>إيه اللي حصل؟</h2>
      <div className="grid3">
        {caseTypes.map(x=>(<button key={x.id} className={'opt '+(c===x.id?'sel':'')} onClick={()=>setC(x.id)}><i>{x.icon}</i>{x.label}</button>))}
      </div>
      <div className="card gps"><span>📍</span><div><b>موقعك الحالي</b><div className="muted">الموقع الحالي · دقة 12 م</div></div><span className="chip ok">GPS شغال</span></div>
      <textarea placeholder="تفاصيل إضافية (اختياري)" rows="3"/>
      <div className="note">هنبحث في نطاق 5 كم، ولو مفيش حد هنوسّع النطاق تدريجيًا.</div>
      <button className="btn big red" onClick={()=>nav('/track')}>ابعت طلب الطوارئ</button>
    </>
  )
}
