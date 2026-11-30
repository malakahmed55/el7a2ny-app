export default function Stepper({ steps, current }) {
  return (
    <ol className="stepper">
      {steps.map((s, i) => (
        <li key={s} className={i < current ? 'done' : i === current ? 'now' : ''}><span>{i < current ? '✓' : i + 1}</span>{s}</li>
      ))}
    </ol>
  )
}
