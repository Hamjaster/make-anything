import { useEffect, useState } from 'react'
import { MODULES, WORKS } from '../content.js'
import { Module, Reveal, SubHead, FlipCard, Activity } from '../ui.jsx'
import '../styles/works.css'

// p^(1/T), renormalised. The floor keeps T=0 from dividing by zero.
const shape = (options, t) => {
  const w = options.map((o) => Math.pow(o.p, 1 / Math.max(t, 0.05)))
  const sum = w.reduce((a, b) => a + b, 0)
  return w.map((x) => x / sum)
}

function Predict({ data }) {
  const [step, setStep] = useState(0)
  const [temp, setTemp] = useState(0.7)
  const [picked, setPicked] = useState(null)
  const s = data.steps[step]
  const dist = shape(s.options, temp)
  const last = step === data.steps.length - 1
  const warn = last // the last step is the hallucination lesson

  const sample = () => {
    let r = Math.random()
    const i = dist.findIndex((p) => (r -= p) <= 0)
    setPicked(s.options[i === -1 ? dist.length - 1 : i].w)
  }
  const go = (n) => { setStep(n); setPicked(null) }

  return (
    <Reveal className="wk-game">
      <div className="wk-game-top">
        <span className="sub-k">{step + 1} / {data.steps.length}</span>
        <span className="wk-dots" aria-hidden="true">
          {data.steps.map((_, i) => <i key={i} className={i === step ? 'on' : i < step ? 'done' : ''} />)}
        </span>
      </div>

      <p className="wk-sentence" aria-live="polite">
        {s.text}{' '}
        {picked ? <span className={`wk-picked ${warn ? 'warn' : ''}`}>{picked}</span> : <span className="wk-caret" aria-hidden="true" />}
      </p>

      <div className="wk-opts" role="group" aria-label="Next word">
        {s.options.map((o, i) => (
          <button type="button" key={o.w} className={`wk-opt ${picked === o.w ? 'on' : ''}`} aria-pressed={picked === o.w}
            disabled={!!picked && picked !== o.w} onClick={() => setPicked(o.w)}>
            <span className="wk-opt-w">{o.w}</span>
            <span className="wk-bar" aria-hidden="true"><span style={{ width: `${dist[i] * 100}%` }} /></span>
            <span className="wk-pct">{Math.round(dist[i] * 100)}%</span>
          </button>
        ))}
      </div>

      <div className="wk-temp">
        <label className="wk-temp-row">
          <span className="field-label">{data.temp.label}</span>
          <input type="range" min="0" max="1" step="0.01" value={temp} onChange={(e) => setTemp(+e.target.value)} />
          <span className="wk-temp-val mono">{temp.toFixed(2)}</span>
        </label>
        <p className="wk-temp-cap">{temp < 0.5 ? data.temp.low : data.temp.high}</p>
      </div>

      {!picked && (
        <div className="wk-actions">
          <button type="button" className="btn" onClick={sample}>Let the model pick</button>
          <span className="muted wk-or">or tap a word</span>
        </div>
      )}

      {picked && (
        <div className={`wk-reveal ${warn ? 'warn' : ''}`} role="status">
          {warn && <span className="wk-warn-tag">⚠ Hallucination</span>}
          <p>{data.reveals[step]}</p>
          <div className="wk-actions">
            {last
              ? <button type="button" className="btn" onClick={() => go(0)}>↺ Restart</button>
              : <button type="button" className="btn" onClick={() => go(step + 1)}>Next →</button>}
            <button type="button" className="ghost-btn small" onClick={() => setPicked(null)}>Pick again</button>
          </div>
        </div>
      )}
    </Reveal>
  )
}

function Scene() {
  return (
    <svg viewBox="0 0 400 250" className="wk-scene" aria-hidden="true">
      <defs>
        <linearGradient id="wk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1648" />
          <stop offset="0.55" stopColor="#c2457a" />
          <stop offset="1" stopColor="#ffb25c" />
        </linearGradient>
        <linearGradient id="wk-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a2f62" />
          <stop offset="1" stopColor="#140c26" />
        </linearGradient>
        <radialGradient id="wk-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff2c4" />
          <stop offset="0.6" stopColor="#ffc66b" />
          <stop offset="1" stopColor="#ffc66b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="170" fill="url(#wk-sky)" />
      <circle cx="120" cy="165" r="46" fill="url(#wk-sun)" />
      <rect y="165" width="400" height="85" fill="url(#wk-sea)" />
      {[178, 190, 204, 220].map((y, i) => <rect key={y} x={98 - i * 6} y={y} width={44 + i * 12} height="2" rx="1" fill="#ffcf7d" opacity={0.7 - i * 0.15} />)}
      <polygon points="300,92 400,60 400,124" fill="#fff4c2" opacity="0.28" />
      <path d="M210 250 L232 150 Q262 120 300 118 L330 112 Q370 118 400 132 L400 250 Z" fill="#160d1f" />
      <path d="M232 150 Q262 120 300 118 L330 112 Q352 115 372 122 Q330 126 300 132 Q262 138 232 150Z" fill="#2c1a35" />
      <polygon points="292,118 308,118 304,74 296,74" fill="#f3ecf2" />
      <polygon points="294.6,106 305.4,106 304.7,98 295.3,98" fill="#d9395e" />
      <polygon points="295.8,90 304.2,90 303.7,82 296.3,82" fill="#d9395e" />
      <rect x="294" y="66" width="12" height="9" fill="#ffe28a" />
      <rect x="292" y="74" width="16" height="3" fill="#2b1c33" />
      <path d="M292 66 L300 58 L308 66Z" fill="#2b1c33" />
      <circle cx="300" cy="70" r="9" fill="#fff2b0" opacity="0.35" />
    </svg>
  )
}

const BLUR = [22, 12, 6, 2, 0]

function Diffusion({ data }) {
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(false)
  const max = data.stages.length - 1

  useEffect(() => {
    if (!playing) return
    if (stage >= max) { setPlaying(false); return }
    const t = setTimeout(() => setStage((s) => s + 1), 900)
    return () => clearTimeout(t)
  }, [playing, stage, max])

  return (
    <Reveal className="wk-diff">
      <div className="wk-canvas">
        <span className="wk-chip mono">“{data.prompt}”</span>
        <div className="wk-frame">
          <div className="wk-scene-wrap" style={{ filter: `blur(${BLUR[stage] ?? 0}px)` }}><Scene /></div>
          <svg className="wk-noise" style={{ opacity: (max - stage) / max }} aria-hidden="true">
            <filter id="wk-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed={stage + 1} /><feColorMatrix type="matrix" values="0.5 0.3 0.2 0 0  0.3 0.5 0.2 0 0  0.3 0.2 0.5 0 0  0 0 0 0 1" /></filter>
            <rect width="100%" height="100%" filter="url(#wk-grain)" />
          </svg>
          <span className="wk-stage mono" aria-live="polite">{stage + 1}. {data.stages[stage]}</span>
        </div>
      </div>
      <div className="wk-diff-ctrl">
        <label className="wk-slider">
          <span className="field-label">{data.slider}</span>
          <input type="range" min="0" max={max} step="1" value={stage}
            onChange={(e) => { setPlaying(false); setStage(+e.target.value) }} aria-valuetext={data.stages[stage]} />
        </label>
        <ol className="wk-ticks" aria-hidden="true">
          {data.stages.map((n, i) => <li key={n} className={i <= stage ? 'on' : ''}>{n}</li>)}
        </ol>
        <button type="button" className="btn" aria-pressed={playing}
          onClick={() => { if (playing) return setPlaying(false); if (stage >= max) setStage(0); setPlaying(true) }}>
          {playing ? '❚❚ Pause' : '▶ Play'}
        </button>
      </div>
    </Reveal>
  )
}

export default function ModuleWorks() {
  const w = WORKS
  return (
    <Module module={MODULES.find((m) => m.id === 'works')}>
      <Reveal className="wk-quote">
        <blockquote className="wk-quote-text">{w.quote.text}</blockquote>
        <div className="wk-quote-by mono">{w.quote.by}</div>
        <p className="wk-after">{w.afterQuote}</p>
      </Reveal>

      <Reveal className="wk-stat">
        <div className="wk-stat-big">{w.stat.big}</div>
        <p>{w.stat.body}</p>
      </Reveal>

      <div>
        <SubHead k={w.formula.k} title={w.formula.title} sub={w.formula.note} />
        <div className="wk-formula">
          {w.formula.parts.map((p, i) => (
            <Reveal key={p.n} className="wk-fcell" delay={i * 90}>
              <div className="card wk-fcard">
                <span className="mono">{p.n}</span>
                <h4>{p.t}</h4>
                <p>{p.d}</p>
              </div>
              {i < w.formula.parts.length - 1 && <span className="wk-times" aria-hidden="true">×</span>}
            </Reveal>
          ))}
        </div>
      </div>

      <div>
        <SubHead k={w.predict.k} title={w.predict.title} sub={w.predict.sub} />
        <Predict data={w.predict} />
      </div>

      <div className="grid c3 wk-words">
        {w.words.map((x, i) => (
          <Reveal key={x.t} className="card" delay={(i % 3) * 80}>
            <h4>{x.t}</h4>
            <p>{x.d}</p>
          </Reveal>
        ))}
      </div>

      <div>
        <SubHead k={w.myths.k} title={w.myths.title} sub={w.myths.hint} />
        <div className="flips">
          {w.myths.cards.map((c) => <FlipCard key={c.before} {...c} beforeLabel="Myth" afterLabel="Reality" />)}
        </div>
      </div>

      <div>
        <SubHead k={w.diffusion.k} title={w.diffusion.title} sub={w.diffusion.body} />
        <Diffusion data={w.diffusion} />
        <p className="wk-note muted">{w.diffusion.note}</p>
      </div>

      <Activity {...w.activity} />
    </Module>
  )
}
