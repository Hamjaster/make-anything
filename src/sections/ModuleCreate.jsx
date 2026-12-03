import { useState } from 'react'
import { CREATE, MODULES } from '../content'
import { useLocal, fill, withFallback, CopyButton, Reveal, Module, SubHead, Statement, Field, Chips, Activity, PromptOut } from '../ui'
import '../styles/create.css'

// ── 1. mediums ──
function Glyph({ id }) {
  if (id === 'image') return (
    <svg viewBox="0 0 120 96" className="cr-glyph cr-g-image" aria-hidden="true">
      <rect x="6" y="6" width="108" height="84" rx="10" />
      <circle className="cr-sun" cx="82" cy="34" r="11" />
      <path d="M6 78 L42 44 L66 66 L82 54 L114 82" />
    </svg>
  )
  if (id === 'video') return (
    <div className="cr-glyph cr-g-video" aria-hidden="true">
      <span className="cr-scan" />
      <svg viewBox="0 0 120 96"><rect x="6" y="6" width="108" height="84" rx="10" /><path className="cr-play" d="M50 32 L78 48 L50 64 Z" /></svg>
    </div>
  )
  const bars = id === 'voice' ? 13 : 6
  return (
    <div className={`cr-glyph cr-bars cr-g-${id}`} aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => <i key={i} style={{ animationDelay: `${(i * 137) % 900}ms` }} />)}
    </div>
  )
}

function Mediums() {
  const [sel, setSel] = useState(0)
  const m = CREATE.mediums[sel]
  const n = CREATE.mediums.length
  const onKey = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    const next = (sel + d + n) % n
    setSel(next)
    document.getElementById(`cr-tab-${CREATE.mediums[next].id}`)?.focus()
  }
  return (
    <Reveal className="cr-mediums">
      <div className="cr-tabs" role="tablist" aria-label="Mediums" onKeyDown={onKey}>
        {CREATE.mediums.map((x, i) => (
          <button key={x.id} id={`cr-tab-${x.id}`} type="button" role="tab" aria-selected={i === sel} aria-controls="cr-medium-panel"
            tabIndex={i === sel ? 0 : -1} className={`cr-tab ${i === sel ? 'on' : ''}`} onClick={() => setSel(i)}>{x.t}</button>
        ))}
      </div>
      <div id="cr-medium-panel" role="tabpanel" aria-labelledby={`cr-tab-${m.id}`} className="cr-panel" key={m.id}>
        <Glyph id={m.id} />
        <div className="cr-panel-body">
          <h3>{m.t}</h3>
          <p className="muted">{m.d}</p>
          <div className="cr-tools">
            {m.tools.map((t) => <a key={t.name} className="cr-tool" href={t.url} target="_blank" rel="noreferrer">{t.name} <span aria-hidden="true">↗</span></a>)}
          </div>
          <p className="cr-tip"><span className="sub-k">Tip</span>{m.tip}</p>
        </div>
      </div>
    </Reveal>
  )
}

// ── 2. image prompt anatomy ──
// Layer order matches CREATE.image.parts: subject, setting, style, lighting, composition, format.
function Picture({ act }) {
  const l = (i) => `cr-l ${act === i ? 'on' : ''}`
  return (
    <svg viewBox="0 0 200 250" className={`cr-pic ${act != null ? 'has' : ''}`} aria-hidden="true">
      <defs>
        <linearGradient id="cr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12131c" /><stop offset="1" stopColor="#2a2a1c" /></linearGradient>
        <radialGradient id="cr-glow"><stop offset="0" stopColor="currentColor" stopOpacity=".55" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="200" height="250" rx="10" fill="url(#cr-sky)" />
      <g className={l(3)}><circle cx="48" cy="150" r="60" fill="url(#cr-glow)" /><circle cx="48" cy="150" r="14" fill="currentColor" /></g>
      <g className={l(1)}>
        <path d="M0 168 Q40 132 82 156 T160 140 T200 150 V250 H0 Z" fill="currentColor" fillOpacity=".18" />
        <path d="M0 184 Q60 160 120 178 T200 170 V250 H0 Z" fill="currentColor" fillOpacity=".3" />
        <rect x="0" y="206" width="200" height="44" fill="#0b0b10" /><rect x="0" y="204" width="200" height="4" fill="currentColor" />
      </g>
      <g className={l(0)} fill="currentColor">
        <circle cx="122" cy="128" r="9" />
        <path d="M108 206 L110 150 Q122 140 134 150 L136 206 Z" />
        <rect x="136" y="160" width="7" height="10" rx="1.5" />
      </g>
      <g className={l(4)} fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M94 112 h-8 v10 M150 112 h8 v10 M94 214 h-8 v-10 M150 214 h8 v-10" />
      </g>
      <g className={l(2)} fill="currentColor">
        {[20, 50, 80, 110, 140, 170, 200, 230].map((y) => <g key={y}><rect x="3" y={y - 5} width="5" height="8" rx="1" /><rect x="192" y={y - 5} width="5" height="8" rx="1" /></g>)}
      </g>
      <g className={l(5)}>
        <rect x="40" y="24" width="120" height="10" rx="3" fill="currentColor" fillOpacity=".7" />
        <rect x="60" y="42" width="80" height="6" rx="3" fill="currentColor" fillOpacity=".4" />
        <rect x="1" y="1" width="198" height="248" rx="9" fill="none" stroke="currentColor" strokeDasharray="5 5" />
      </g>
    </svg>
  )
}

function Anatomy() {
  const { image } = CREATE
  const [act, setAct] = useState(null)
  const on = (i) => ({ onMouseEnter: () => setAct(i), onFocus: () => setAct(i), onClick: () => setAct(i) })
  return (
    <div>
      <SubHead k={image.k} title={image.title} sub={image.sub} />
      <Reveal className="cr-anat" onMouseLeave={() => setAct(null)}>
        <ol className="cr-parts">
          {image.parts.map((p, i) => (
            <li key={p.t}>
              <button type="button" className={`cr-part ${act === i ? 'on' : ''}`} aria-pressed={act === i} {...on(i)}>
                <span className="cr-part-n">{i + 1}</span>
                <span><strong>{p.t}</strong><span className="muted">{p.d}</span></span>
              </button>
            </li>
          ))}
        </ol>
        <div className="cr-anat-right">
          <Picture act={act} />
          <div className={`cr-prompt ${act != null ? 'has' : ''}`}>
            <div className="cr-prompt-head"><span className="sub-k">Prompt</span><CopyButton text={image.parts.map((p) => p.ex).join(', ') + '.'} /></div>
            <p>
              {image.parts.map((p, i) => (
                <span key={p.t}>
                  <span className={`cr-seg ${act === i ? 'on' : ''}`} onMouseEnter={() => setAct(i)} onClick={() => setAct(i)}>{p.ex}</span>
                  {i < image.parts.length - 1 ? ', ' : '.'}
                </span>
              ))}
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  )
}

// ── 3. poster exercise ──
// One two-colour scheme per palette, in CREATE.posterBuilder.palettes order.
const SCHEMES = [
  { bg: '#0b0b0b', fg: '#ff4fa3', sw: 'linear-gradient(135deg,#ff4fa3 50%,#0b0b0b 50%)' },
  { bg: '#1f5cff', fg: '#ffffff', sw: 'linear-gradient(135deg,#1f5cff 50%,#ffffff 50%)' },
  { bg: '#0f3b1e', fg: '#b6f24a', sw: 'linear-gradient(135deg,#b6f24a 50%,#0f3b1e 50%)' },
  { bg: '#3b1665', fg: '#ff8a3d', sw: 'linear-gradient(135deg,#ff8a3d 50%,#3b1665 50%)' },
  { bg: '#f2f2ef', fg: '#0b0b0b', sw: 'linear-gradient(135deg,#0b0b0b 50%,#f2f2ef 50%)' },
]

function Poster() {
  const pb = CREATE.posterBuilder
  const [values, setValues] = useLocal('create-poster', {})
  const [style, setStyle] = useLocal('create-poster-style', pb.styles[0])
  const [palette, setPalette] = useLocal('create-poster-palette', pb.palettes[0])
  const v = withFallback(pb.fields, values)
  const text = fill(pb.template, { ...v, style: style.toLowerCase(), palette: palette.toLowerCase() })
  const s = SCHEMES[Math.max(0, pb.palettes.indexOf(palette))]
  const si = Math.max(0, pb.styles.indexOf(style))
  return (
    <div className="cr-poster-wrap">
      <Activity k={pb.k} title={pb.title}><p className="cr-intro muted">{pb.intro}</p></Activity>
      <Reveal className="cr-steps">
        {pb.steps.map((st, i) => (
          <div key={st.t} className="card cr-step">
            <span className="cr-step-n">{String(i + 1).padStart(2, '0')}</span>
            <h4>{st.t}</h4>
            <p>{st.d}</p>
            <span className="cr-step-m">{st.m}</span>
          </div>
        ))}
      </Reveal>
      <Reveal className="cr-builder">
        <div className="cr-builder-form">
          <div className="fields">
            {pb.fields.map((f) => (
              <Field key={f.id} label={f.label} placeholder={f.ph} value={values[f.id]} onChange={(x) => setValues({ ...values, [f.id]: x })} />
            ))}
          </div>
          <Chips label="Style" options={pb.styles} value={style} onChange={setStyle} />
          <div className="chips cr-pal" role="group" aria-label="Palette">
            <span className="field-label">Palette</span>
            <div className="chips-row">
              {pb.palettes.map((o, i) => (
                <button type="button" key={o} className={`chip ${o === palette ? 'on' : ''}`} aria-pressed={o === palette} onClick={() => setPalette(o)}>
                  <i style={{ background: SCHEMES[i].sw }} />{o}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={`cr-poster cr-ps-${si}`} style={{ '--p-bg': s.bg, '--p-fg': s.fg }} aria-label="Poster preview" role="img">
          <span className="cr-poster-ev">{v.event}</span>
          <strong className="cr-poster-h">{v.headline}</strong>
          <span className="cr-poster-art" aria-hidden="true"><i /><i /><i /></span>
          <span className="cr-poster-sub">{v.subject}</span>
          <span className="cr-poster-d">{v.details}</span>
        </div>
      </Reveal>
      <Reveal><PromptOut text={text} /></Reveal>
      <Reveal className="cr-fixes">
        <div className="sub-k">Then fix it</div>
        {pb.fixes.map((f) => {
          const t = fill(f, { headline: v.headline })
          return <div key={f} className="cr-fix"><span>{t}</span><CopyButton text={t} /></div>
        })}
      </Reveal>
    </div>
  )
}

// ── 4. video ──
function Video() {
  const { video } = CREATE
  const joined = video.parts.map((p) => p.ex).join(', ') + '.'
  return (
    <div>
      <SubHead k={video.k} title={video.title} sub={video.sub} />
      <Reveal className="cr-shot">
        <div className="cr-shot-row">
          {video.parts.map((p, i) => (
            <span key={p.t} className="cr-shot-part">
              <span className="sub-k">{p.t}</span>
              <span className="cr-shot-ex">{p.ex}{i < video.parts.length - 1 ? ',' : '.'}</span>
            </span>
          ))}
        </div>
        <CopyButton text={joined} label="Copy prompt" />
      </Reveal>
      <Reveal as="ol" className="cr-flow">
        {video.workflow.map((w, i) => (
          <li key={w.t} className="card cr-flow-step">
            <span className="cr-step-n">{String(i + 1).padStart(2, '0')}</span>
            <h4>{w.t}</h4>
            <p>{w.d}</p>
          </li>
        ))}
      </Reveal>
    </div>
  )
}

// ── 5. the code insight ──
function Code() {
  const { code } = CREATE
  const stages = code.rule.split('→').map((x) => x.trim())
  const last = code.items.length - 1
  return (
    <section className="cr-code" aria-labelledby="cr-code-title">
      <Reveal>
        <div className="sub-k">{code.k}</div>
        <h3 id="cr-code-title" className="cr-code-title">{code.title}</h3>
        <p className="cr-code-body">{code.body}</p>
      </Reveal>
      <Reveal className="cr-rule" aria-label={code.rule}>
        {stages.map((st, i) => (
          <span key={st} className="cr-rule-part">
            <span className={`cr-stage cr-stage-${i}`}>{st}</span>
            {i < stages.length - 1 && <span className="cr-arrow" aria-hidden="true">→</span>}
          </span>
        ))}
      </Reveal>
      <Reveal className="cr-items">
        {code.items.map((it, i) => (
          <div key={it.t} className={`cr-item ${i === last ? 'cr-item-alt' : ''}`}>
            <span className="cr-item-icon" aria-hidden="true">{i === last ? '◎' : '</>'}</span>
            <h4>{it.t}</h4>
            <p className="cr-item-how">{it.how}</p>
            <blockquote>“{it.ask}”</blockquote>
            <CopyButton text={it.ask} />
          </div>
        ))}
      </Reveal>
      <Reveal as="p" className="cr-code-note">{code.note}</Reveal>
    </section>
  )
}

function Rules() {
  const { rules } = CREATE
  return (
    <Reveal className="cr-rules">
      <h3>{rules.title}</h3>
      <ol>{rules.items.map((r, i) => <li key={r}><span className="cr-rules-n">{String(i + 1).padStart(2, '0')}</span>{r}</li>)}</ol>
    </Reveal>
  )
}

export default function ModuleCreate() {
  return (
    <Module module={MODULES.find((m) => m.id === 'create')}>
      <Statement lines={CREATE.statement} />
      <Mediums />
      <Anatomy />
      <Poster />
      <Video />
      <Code />
      <Rules />
    </Module>
  )
}
