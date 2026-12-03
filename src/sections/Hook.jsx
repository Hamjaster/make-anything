import { useEffect, useRef, useState } from 'react'
import { HOOK } from '../content.js'
import { CopyButton, Reveal, useLocal } from '../ui.jsx'
import '../styles/shell.css'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function useTyped(list) {
  const [s, setS] = useState(() => (reduced() ? list[0] : ''))
  useEffect(() => {
    if (reduced()) return
    let i = 0, n = 0, del = false, t
    const tick = () => {
      n += del ? -1 : 1
      setS(list[i].slice(0, n))
      let wait = del ? 26 : 45 + Math.random() * 60
      if (!del && n === list[i].length) { del = true; wait = 1700 }
      else if (del && n === 0) { del = false; i = (i + 1) % list.length; wait = 380 }
      t = setTimeout(tick, wait)
    }
    t = setTimeout(tick, 700)
    return () => clearTimeout(t)
  }, [list])
  return s
}

// Words light up from dim to bright as the paragraph scrolls through the viewport.
function Scrub({ text }) {
  const words = text.split(' ')
  const ref = useRef(null)
  const [lit, setLit] = useState(0)
  useEffect(() => {
    if (reduced()) return setLit(words.length)
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = ref.current.getBoundingClientRect(), vh = innerHeight
        const p = (vh * 0.85 - r.top) / (r.height + vh * 0.2)
        setLit(Math.round(Math.min(1, Math.max(0, p)) * words.length))
      })
    }
    on()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [words.length])
  return (
    <p ref={ref} className="hook-scrub">
      {words.map((w, k) => <span key={k} className={k < lit ? 'on' : ''}>{w} </span>)}
    </p>
  )
}

export default function Hook() {
  const typed = useTyped(HOOK.typed)
  const [pick, setPick] = useLocal('hook-pick', null)
  const d = HOOK.demo
  return (
    <section id="hook" className="hook-sec">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">{HOOK.eyebrow}</div>
          <h2 className="hook-q">{HOOK.question}</h2>
          <div className="hook-bar" aria-hidden="true">
            <span className="hook-spark">✦</span>
            <span className="hook-typed">{typed}<i className="hook-caret" /></span>
            <span className="hook-go">↑</span>
          </div>
        </Reveal>
        <div className="hook-opts" role="group" aria-label={HOOK.question}>
          {HOOK.options.map((o, k) => (
            <Reveal key={o.k} delay={k * 90}>
              <button type="button" className={`hook-opt ${pick === o.k ? 'on' : ''}`} style={{ '--c': o.color }}
                aria-pressed={pick === o.k} onClick={() => setPick(pick === o.k ? null : o.k)}>
                <span className="hook-letter">{o.k}</span>
                <span className="hook-opt-t">{o.title}</span>
                <span className="hook-opt-b">{o.body}</span>
              </button>
            </Reveal>
          ))}
        </div>
        <Reveal className="card hook-demo">
          <div className="sub-k">{d.k}</div>
          <h3>{d.title}</h3>
          <p>{d.body}</p>
          <div className="hook-prompt">
            <pre>{d.prompt}</pre>
            <CopyButton text={d.prompt} />
          </div>
        </Reveal>
        <Scrub text={HOOK.statement} />
      </div>
    </section>
  )
}
