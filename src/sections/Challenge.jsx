import { CHALLENGE } from '../content.js'
import { Reveal, useLocal } from '../ui.jsx'
import '../styles/shell.css'

export default function Challenge() {
  const [done, setDone] = useLocal('challenge', [])
  const n = CHALLENGE.days.filter((_, i) => done[i]).length
  const total = CHALLENGE.days.length
  const toggle = (i) => setDone((d) => CHALLENGE.days.map((_, k) => (k === i ? !d[k] : !!d[k])))
  const [a, em, b] = CHALLENGE.title
  return (
    <section id="challenge" className="ch-sec">
      <div className="wrap">
        <Reveal className="ch-head">
          <div>
            <div className="eyebrow">{CHALLENGE.eyebrow}</div>
            <h2 className="ch-title">{a}<span className="serif">{em}</span>{b}</h2>
            <p className="muted ch-sub">{CHALLENGE.sub}</p>
          </div>
          <div className="ch-ring" role="img" aria-label={`${n} of ${total} days done`}>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle className="ch-track" cx="60" cy="60" r="52" pathLength="100" />
              <circle className="ch-fill" cx="60" cy="60" r="52" pathLength="100" style={{ strokeDashoffset: 100 - (n / total) * 100 }} />
            </svg>
            <span className="ch-ring-n">{n}/{total}</span>
            <span className="ch-ring-k mono">days done</span>
          </div>
        </Reveal>
        <ol className="ch-days">
          {CHALLENGE.days.map((t, i) => (
            <li key={i}>
              <button type="button" className={`ch-day ${done[i] ? 'on' : ''}`} aria-pressed={!!done[i]} onClick={() => toggle(i)}>
                <span className="ch-day-n mono">Day {i + 1}</span>
                <span className="ch-check" aria-hidden="true">{done[i] ? '✓' : ''}</span>
                <span className="ch-task">{t}</span>
              </button>
            </li>
          ))}
        </ol>
        <p className="ch-done" aria-live="polite">{n === total ? CHALLENGE.done : ''}</p>
      </div>
    </section>
  )
}
