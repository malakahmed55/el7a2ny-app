import { Link } from 'react-router-dom'
export default function Home() {
  return (
    <>
      <section className="hero"><h1>إلحقني</h1><p>مساعدتك على بعد خطوات منك</p>
        <Link to="/sos" className="sos-big">SOS</Link><small>اضغط وقت الطوارئ</small></section>
      <div className="note">⚠️ إلحقني مش بديل لرقم الإسعاف الرسمي <b>123</b></div>
      <h3>الخدمات</h3>
      <div className="grid2">
        <Link to="/sos" className="tile t-red"><i>🚑</i><b>مساعدة طوارئ</b><small>أقرب دكتور أو إسعاف</small></Link>
        <Link to="/roadside" className="tile t-amber"><i>🔧</i><b>عطل سيارة</b><small>ميكانيكي أو ونش</small></Link>
        <Link to="/transport" className="tile t-teal"><i>🚇</i><b>مواصلات القاهرة</b><small>أحسن طريق</small></Link>
        <Link to="/admin" className="tile t-navy"><i>🛡️</i><b>لوحة الأدمن</b><small>مراجعة المقدمين</small></Link>
      </div>
      <h3>طلباتك الأخيرة</h3>
      <div className="card"><div className="row between"><b>عطل بطارية</b><span className="chip ok">اكتمل</span></div><div className="muted">أمس · ورشة الأمل · 250 جنيه</div></div>
    </>
  )
}
