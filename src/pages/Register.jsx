import { useState } from 'react'
const kinds = ['دكتور','إسعافات أولية','سواق','دكتور + سواق','إسعافات + سواق','ميكانيكي','ونش','بنشر','بطاريات']
export default function Register() {
  const [k, setK] = useState(['دكتور']); const [done, setDone] = useState(false)
  const toggle = x => setK(k.includes(x)?k.filter(y=>y!==x):[...k,x])
  if (done) return (<div className="card center"><div className="big-emoji">⏳</div><h2>حسابك قيد المراجعة</h2><p className="muted">الأدمن هيراجع مستنداتك. مش هتظهر لأي مستخدم قبل الموافقة.</p><span className="chip warn">Pending</span></div>)
  return (
    <>
      <h2>سجّل كمقدم خدمة</h2>
      <label className="field">الاسم<input defaultValue="ملك أحمد"/></label>
      <label className="field">رقم الموبايل<input defaultValue="01500000000" dir="ltr"/></label>
      <b>نوع الخدمة</b>
      <div className="chips">{kinds.map(x=>(<button key={x} className={'chipbtn '+(k.includes(x)?'on':'')} onClick={()=>toggle(x)}>{x}</button>))}</div>
      <b>المستندات</b>
      <div className="upload">📄 ارفع الشهادات / الرخص</div>
      <div className="upload">🚗 بيانات المركبة (لو سواق)</div>
      <button className="btn big red" onClick={()=>setDone(true)}>ابعت للمراجعة</button>
    </>
  )
}
