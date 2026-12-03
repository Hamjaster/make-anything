import { useEffect, useRef, useState } from 'react'
import { BUILD, MODULES } from '../content.js'
import { Module, Statement, SubHead, Reveal, Activity, Field, Chips, PromptOut, CopyButton, useLocal, fill, withFallback } from '../ui.jsx'
import '../styles/build.css'

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

function Ladder() {
  const { levels } = BUILD.ladder
  const [sel, setSel] = useState(0)
  const refs = useRef([])
  const onKey = (e) => {
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    const i = (sel + d + levels.length) % levels.length
    setSel(i); refs.current[i]?.focus()
  }
  const l = levels[sel]
  return (
    <div>
      <SubHead k={BUILD.ladder.k} title={BUILD.ladder.title} sub={BUILD.ladder.sub} />
      <Reveal className="bd-ladder">
        <div className="bd-steps" role="tablist" aria-label={BUILD.ladder.k} onKeyDown={onKey}>
          {levels.map((v, i) => (
            <button key={v.n} ref={(el) => (refs.current[i] = el)} type="button" role="tab" id={`bd-tab-${i}`}
              aria-selected={i === sel} aria-controls="bd-level" tabIndex={i === sel ? 0 : -1}
              className={`bd-step ${i === sel ? 'on' : ''} ${i < sel ? 'past' : ''}`} style={{ '--i': i }} onClick={() => setSel(i)}>
              <span className="bd-step-n">{v.n}</span>
              <span className="bd-step-t">{v.t}</span>
              <span className="bd-step-bar" aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="bd-level card" id="bd-level" role="tabpanel" aria-labelledby={`bd-tab-${sel}`} key={sel}>
          <div className="sub-k">Level {l.n} · {l.t}</div>
          <p className="bd-level-d">{l.d}</p>
          <blockquote className="bd-quote">“{l.ex}”</blockquote>
          <p className="bd-you">{l.you}</p>
        </div>
      </Reveal>
    </div>
  )
}

function AgentLoop() {
  const a = BUILD.agent
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (reduced()) return
    const t = setInterval(() => setTick((n) => n + 1), 1700)
    return () => clearInterval(t)
  }, [])
  const on = tick % a.loop.length
  const pos = [[130, 26], [234, 130], [130, 234], [26, 130]] // top, right, bottom, left
  return (
    <div className="bd-agent">
      <SubHead k={a.k} title={a.title} sub={a.body} />
      <Reveal className="bd-agent-grid">
        <svg className="bd-loop" viewBox="-24 -4 308 268" role="img" aria-label={a.loop.join(', then ')}>
          <circle cx="130" cy="130" r="104" className="bd-loop-ring" />
          <g className="bd-loop-dot" style={{ transform: `rotate(${tick * 90}deg)` }}>
            <circle cx="130" cy="26" r="9" />
          </g>
          {a.loop.map((w, i) => (
            <g key={w} className={`bd-loop-w ${i === on ? 'on' : ''}`}>
              <rect x={pos[i][0] - 40} y={pos[i][1] - 17} width="80" height="34" rx="17" />
              <text x={pos[i][0]} y={pos[i][1] + 5} textAnchor="middle">{w}</text>
            </g>
          ))}
          <text x="130" y="136" textAnchor="middle" className="bd-loop-c">agent</text>
        </svg>
        <div className="bd-tools">
          <div className="sub-k">The agent can reach for</div>
          <ul>{a.tools.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
        </div>
      </Reveal>
      <Reveal className="bd-warn"><span className="bd-warn-i" aria-hidden="true">!</span><p>{a.warning}</p></Reveal>
    </div>
  )
}



export default function ModuleBuild() {
  return (
    <Module module={MODULES.find((m) => m.id === 'build')}>
      <Statement lines={BUILD.statement} />
      <Ladder />
      <AgentLoop />
      <Reveal className="bd-rules">
        <div className="sub-k">Rules</div>
        <h3>{BUILD.rules.title}</h3>
        <ol>{BUILD.rules.items.map((r, i) => <li key={r}><span>{i + 1}</span>{r}</li>)}</ol>
      </Reveal>
    </Module>
  )
}
