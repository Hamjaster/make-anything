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

function Meta() {
  const m = BUILD.meta
  return (
    <div className="bd-meta">
      <SubHead k={m.k} title={m.title} sub={m.body} />
      <Reveal as="ol" className="bd-log">
        {m.steps.map((s, i) => (
          <li key={s.t}>
            <span className="bd-log-n">{String(i + 1).padStart(2, '0')}</span>
            <div className="bd-log-body">
              <h4>{s.t}</h4>
              {i === 0 ? <pre className="bd-log-prompt"><span aria-hidden="true">&gt; </span>{s.d}</pre> : <p>{s.d}</p>}
              {i === 3 && (
                <div className="bd-agents" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((k) => <span key={k} style={{ '--d': `${2.2 + k * 0.7}s`, '--w': `${7 - k}` }}><i /></span>)}
                </div>
              )}
            </div>
          </li>
        ))}
      </Reveal>
    </div>
  )
}

function Exercise() {
  const ab = BUILD.appBuilder
  const [v, setV] = useLocal('build-app', { idea: ab.ideas[0].id, vibe: ab.vibes[0] })
  const set = (k) => (x) => setV({ ...v, [k]: x })
  const idea = ab.ideas.find((i) => i.id === v.idea) || ab.ideas[0]
  const vibe = v.vibe || ab.vibes[0]
  const text = fill(ab.template, { ...withFallback(ab.fields, v), what: idea.what, features: idea.features, vibe: vibe.toLowerCase() })
  return (
    <div className="bd-ex">
      <Activity k={ab.k} title={ab.title}><p className="bd-intro">{ab.intro}</p></Activity>
      <div>
        <div className="bd-toolcards">
          {BUILD.tools.map((t) => (
            <Reveal key={t.name} className="card bd-tool">
              <div className="bd-tool-top"><b>{t.name}</b><span className="mono">{t.by}</span></div>
              <p>{t.d}</p>
              <span className="bd-pub mono">{t.pub}</span>
              <a className="btn small bd-open" href={t.url} target="_blank" rel="noreferrer">Open {t.name} ↗</a>
            </Reveal>
          ))}
        </div>
        <p className="note">{BUILD.toolsNote}</p>
      </div>
      <ol className="bd-plan">
        {ab.steps.map((s, i) => (
          <Reveal as="li" key={s.t} delay={i * 60}>
            <span className="mono bd-plan-n">{String(i + 1).padStart(2, '0')}</span>
            <b>{s.t}</b>
            <em>{s.d}</em>
            <span className="mono bd-plan-m">{s.m}</span>
          </Reveal>
        ))}
      </ol>
      <div className="bd-builder">
        <div className="bd-form">
          <div className="chips" role="group" aria-label="Pick an idea">
            <span className="field-label">Pick an idea</span>
            <div className="bd-ideas">
              {ab.ideas.map((i) => (
                <button key={i.id} type="button" className={`bd-idea ${i.id === idea.id ? 'on' : ''}`} aria-pressed={i.id === idea.id} onClick={() => set('idea')(i.id)}>
                  <b>{i.t}</b><span>{i.what}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="fields">
            {ab.fields.map((f) => <Field key={f.id} label={f.label} placeholder={f.ph} value={v[f.id]} onChange={set(f.id)} />)}
          </div>
          <Chips label="Vibe" options={ab.vibes} value={vibe} onChange={set('vibe')} />
        </div>
        <PromptOut text={text}>
          {BUILD.tools.map((t) => <a key={t.name} className="ghost-btn small" href={t.url} target="_blank" rel="noreferrer">Open {t.name} ↗</a>)}
        </PromptOut>
      </div>
      <div>
        <div className="sub-k">Follow-ups</div>
        <ul className="bd-follow">
          {ab.followups.map((f) => <li key={f}><p>{f}</p><CopyButton text={f} /></li>)}
        </ul>
      </div>
    </div>
  )
}

export default function ModuleBuild() {
  return (
    <Module module={MODULES.find((m) => m.id === 'build')}>
      <Statement lines={BUILD.statement} />
      <Ladder />
      <AgentLoop />
      <Meta />
      <Exercise />
      <Reveal className="bd-rules">
        <div className="sub-k">Rules</div>
        <h3>{BUILD.rules.title}</h3>
        <ol>{BUILD.rules.items.map((r, i) => <li key={r}><span>{i + 1}</span>{r}</li>)}</ol>
      </Reveal>
    </Module>
  )
}
