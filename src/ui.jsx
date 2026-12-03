// Shared building blocks. Every section uses these so the modules look like one site.
import { useEffect, useRef, useState } from 'react'

// State that survives a reload. All keys are namespaced so the site can be cleared in one go.
export function useLocal(key, initial) {
  const k = 'make-anything:' + key
  const [v, setV] = useState(() => {
    try { return JSON.parse(localStorage.getItem(k)) ?? initial } catch { return initial }
  })
  useEffect(() => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* private mode */ } }, [k, v])
  return [v, setV]
}

// "{name}" slots → values; an empty value falls back to the field's placeholder.
export const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, id) => values[id] ?? '')
export const withFallback = (fields, values) =>
  Object.fromEntries(fields.map((f) => [f.id, (values[f.id] || '').trim() || f.ph]))

export function CopyButton({ text, label = 'Copy', className = 'copy-btn' }) {
  const [done, setDone] = useState(false)
  return (
    <button type="button" className={className} onClick={async () => {
      try { await navigator.clipboard.writeText(text) } catch { return }
      setDone(true); setTimeout(() => setDone(false), 1400)
    }}>{done ? 'Copied ✓' : label}</button>
  )
}

// Fades children up when they scroll into view.
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>{children}</Tag>
}

// <section> wrapper that sets --accent for everything inside a module.
export function Module({ module: m, children }) {
  return (
    <section id={m.id} className="module" style={{ '--accent': m.color }}>
      <div className="wrap">
        <Reveal className="mod-head">
          <div className="mod-n" aria-hidden="true">{m.n}</div>
          <div>
            <div className="mod-kicker">Module {m.n} · {m.mins} min</div>
            <h2 className="mod-title">{m.title}</h2>
            <p className="mod-line">{m.line}<em>{m.lineEm}</em>{m.lineEnd}</p>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export function SubHead({ k, title, sub }) {
  return (
    <Reveal className="sub-head">
      {k && <div className="sub-k">{k}</div>}
      <h3>{title}</h3>
      {sub && <p className="muted">{sub}</p>}
    </Reveal>
  )
}

// Two big lines; the second is the serif, accent-coloured punchline.
export function Statement({ lines }) {
  return (
    <Reveal className="statement">
      <span>{lines[0]}</span> <em>{lines[1]}</em>
    </Reveal>
  )
}

export function FlipCard({ before, after, beforeLabel = 'Before', afterLabel = 'After' }) {
  const [on, setOn] = useState(false)
  return (
    <button type="button" className={`flip-card ${on ? 'flipped' : ''}`} aria-pressed={on} onClick={() => setOn(!on)}>
      <span className="flip-face flip-front">
        <span className="flip-k">{beforeLabel}</span>
        <span className="flip-text">{before}</span>
        <span className="flip-hint">Tap to flip ↻</span>
      </span>
      <span className="flip-face flip-back">
        <span className="flip-k">{afterLabel}</span>
        <span className="flip-text">{after}</span>
      </span>
    </button>
  )
}

export function Field({ label, value, onChange, placeholder, multiline }) {
  const Tag = multiline ? 'textarea' : 'input'
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <Tag value={value || ''} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} rows={multiline ? 3 : undefined} />
    </label>
  )
}

// Single-choice pills.
export function Chips({ label, options, value, onChange }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {label && <span className="field-label">{label}</span>}
      <div className="chips-row">
        {options.map((o) => (
          <button type="button" key={o} className={`chip ${o === value ? 'on' : ''}`} aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>
        ))}
      </div>
    </div>
  )
}

// The dashed "in the room" card that closes each module.
export function Activity({ k, title, steps, note, children }) {
  return (
    <Reveal className="activity">
      <span className="activity-tag">{k}</span>
      <h3>{title}</h3>
      {steps && <ol>{steps.map((s) => <li key={s}>{s}</li>)}</ol>}
      {children}
      {note && <p className="note">{note}</p>}
    </Reveal>
  )
}

// The prompt output panel used by every builder.
export function PromptOut({ k = 'Your prompt', text, copyLabel = 'Copy prompt', children }) {
  return (
    <div className="prompt-out">
      <div className="prompt-out-head"><span className="sub-k">{k}</span><CopyButton text={text} label={copyLabel} /></div>
      <pre>{text}</pre>
      {children && <div className="prompt-out-foot">{children}</div>}
    </div>
  )
}
