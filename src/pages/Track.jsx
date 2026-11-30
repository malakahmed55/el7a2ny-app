import { useState } from 'react'
import MapMock from '../components/MapMock'
import Stepper from '../components/Stepper'
import ProviderCard from '../components/ProviderCard'
import { provider } from '../data'
const steps = ['تم الإرسال','جاري البحث','تم القبول','في الطريق','وصل','اكتمل']
export default function Track() {
  const [s, setS] = useState(3)
  return (
    <>
      <div className="row between"><h2>طلبك</h2><span className="chip warn">{steps[s]}</span></div>
      <MapMock showProvider={s>=2}/>
      <Stepper steps={steps} current={s}/>
      {s>=2 && <ProviderCard p={provider}/>}
      {s<2 && <div className="card center"><div className="pulse"/>بندوّر على أقرب مقدم خدمة…</div>}
      <div className="row">
        <button className="btn ghost" onClick={()=>setS(Math.min(5,s+1))}>الحالة التالية (تجربة)</button>
        <button className="btn ghost danger">إلغاء الطلب</button>
      </div>
    </>
  )
}
