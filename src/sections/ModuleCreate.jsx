import { useState } from 'react'
import { CREATE, MODULES } from '../content'
import { VOICE, URDU, SPAGHETTI } from '../deckExtra'
import { CopyButton, Reveal, Module, SubHead, Statement } from '../ui'
import '../styles/create.css'

// ── 1. mediums, each with real AI-made samples ──
const IA = 'ImagineArt community'
const SAMPLES = {
  image: [
    { src: './media/ia-2.webp', by: 'silvanusrickychristian' },
    { src: './media/ia-12.webp', by: 'rubbiahussain' },
    { src: './media/ia-31.webp', by: 'patriciaesser' },
    { src: './media/ia-32.webp', by: 'carlosadalbertod’jesusmolina' },
    { src: './media/ia-42.webp', by: 'minouche.hijkoop' },
    { src: './media/ia-43.webp', by: 'Reem Hammoud1' },
  ],
  video: [
    { src: './media/ia-30.mp4', poster: './media/ia-30-poster.jpg', by: 'ai_with_shah' },
    { src: './media/ia-40.mp4', poster: './media/ia-40-poster.jpg', by: 'syedabuthahir6' },
    { src: './media/ia-37.mp4', poster: './media/ia-37-poster.jpg', by: 'amcurry3tx' },
    { src: './media/ia-18.mp4', poster: './media/ia-18-poster.jpg', by: '朱jacksen' },
  ],
  voice: [{ label: URDU.sample.label, src: URDU.sample.src, answer: URDU.sample.text, rtl: true }, ...VOICE.tracks],
  music: [
    { id: '1862ad59-8264-43ff-97b3-a95161598ef7', t: 'Mani La Nga' },
    { id: '29817a02-e552-4f0a-94ab-a48d3699b4b5', t: 'Leaving me' },
    { id: '0cb4dcee-8e29-4c9f-9568-a0b090ef580b', t: 'Something Lived in the Pause' },
  ],
}

function Samples({ id }) {
  const list = SAMPLES[id]
  if (id === 'image') return (
    <div className="cr-samples cr-s-image">
      {list.map((s) => <figure key={s.src}><img src={s.src} alt="AI-generated image" loading="lazy" /><figcaption>@{s.by} · {IA}</figcaption></figure>)}
    </div>
  )
  if (id === 'video') return (
    <div className="cr-samples cr-s-video">
      {list.map((s) => <figure key={s.src}><video src={s.src} poster={s.poster} controls preload="none" playsInline /><figcaption>@{s.by} · {IA}</figcaption></figure>)}
    </div>
  )
  if (id === 'voice') return (
    <div className="cr-samples cr-s-voice">
      {list.map((s) => (
        <div key={s.src} className="cr-clip">
          <strong>{s.label}</strong>
          <audio src={s.src} controls preload="none" />
          <span className="muted" dir={s.rtl ? 'rtl' : undefined}>{s.answer}</span>
        </div>
      ))}
    </div>
  )
  return (
    <div className="cr-samples cr-s-music">
      {list.map((s) => <iframe key={s.id} src={`https://suno.com/embed/${s.id}`} title={`${s.t}, made with Suno`} loading="lazy" allow="autoplay; encrypted-media" />)}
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
        <div className="cr-panel-body">
          <h3>{m.t}</h3>
          <p className="muted">{m.d} Every sample here was made by AI.</p>
          <div className="cr-tools">
            {m.tools.map((t) => <a key={t.name} className="cr-tool" href={t.url} target="_blank" rel="noreferrer">{t.name} <span aria-hidden="true">↗</span></a>)}
          </div>
        </div>
        <Samples id={m.id} />
      </div>
    </Reveal>
  )
}

// ── 2. the spaghetti test: how fast video models improved ──
function Spaghetti() {
  const s = SPAGHETTI
  return (
    <div>
      <SubHead k={s.k} title={s.title} sub={s.sub} />
      <Reveal className="cr-spag">
        {[s.left, s.right].map((v) => (
          <figure key={v.id}>
            <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0${v.mute ? '&mute=1' : ''}`} title={`Will Smith eating spaghetti, ${v.tag}`} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen />
            <figcaption><strong>{v.tag}</strong><span className="muted">{v.d}</span></figcaption>
          </figure>
        ))}
      </Reveal>
      <p className="cr-code-note">{s.note}</p>
    </div>
  )
}

// ── 3. image prompt anatomy ──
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

// ── 4. the code insight ──
function Code() {
  const { code } = CREATE
  const stages = code.rule.split('→').map((x) => x.trim())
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
      <Spaghetti />
      <Anatomy />
      <Code />
      <Rules />
    </Module>
  )
}
