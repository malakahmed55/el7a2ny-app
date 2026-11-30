import { useState } from 'react'
import { pending } from '../data'
export default function Admin() {
  const [list, setList] = useState(pending.map(p=>({...p,state:'pending'})))
  const set = (id,state)=>setList(list.map(p=>p.id===id?{...p,state}:p))
  return (
    <>
      <h2>مراجعة مقدمي الخدمة</h2>
      <div className="stats"><div><b>{list.filter(p=>p.state==='pending').length}</b><small>معلّق</small></div><div><b>12</b><small>معتمد</small></div><div><b>3</b><small>طلبات اليوم</small></div><div><b>0</b><small>شكاوى</small></div></div>
      {list.map(p=>(
        <div key={p.id} className="card">
          <div className="row between"><b>{p.name}</b>
            <span className={'chip '+(p.state==='approved'?'ok':p.state==='rejected'?'bad':'warn')}>{{pending:'معلّق',approved:'تمت الموافقة',rejected:'مرفوض'}[p.state]}</span></div>
          <div className="muted">{p.kind}</div>
          <div className="docs">{p.docs.map(d=><span key={d} className="doc">📎 {d}</span>)}</div>
          {p.state==='pending' && <div className="row"><button className="btn ok" onClick={()=>set(p.id,'approved')}>موافقة</button><button className="btn ghost danger" onClick={()=>set(p.id,'rejected')}>رفض</button></div>}
        </div>))}
    </>
  )
}
