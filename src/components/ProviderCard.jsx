export default function ProviderCard({ p }) {
  return (
    <div className="card provider">
      <div className="avatar">{p.name[0]}</div>
      <div className="grow">
        <b>{p.name}</b><div className="muted">{p.kind}</div>
        <div className="muted">⭐ {p.rating} · {p.jobs} خدمة</div>
        <div className="muted">{p.car} · {p.plate}</div>
      </div>
      <div className="eta"><b>{p.eta}</b><small>دقايق</small></div>
      <div className="row full"><button className="btn ghost">📞 اتصال</button><button className="btn ghost">💬 رسالة</button></div>
    </div>
  )
}
