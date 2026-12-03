import { useState } from 'react'
import { CREATE, MODULES } from '../content'
import { VOICE, URDU, SPAGHETTI } from '../deckExtra'
import { Reveal, Module, SubHead, Statement } from '../ui'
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
    { id: 'sF9SexIUUk8', by: 'Seedance 2.5 in 4K · BytePlus' },
    { id: 'ogWl77i4lFI', by: 'Seedance 2.5 · Aivoxy' },
    { id: 'Ric_xmL_-gE', by: 'One prompt, zero cameras · Aivoxy' },
    { id: '5ymQgaSP03Q', by: 'Seedance 2.5, built for the big screen · BytePlus' },
  ],
  voice: [...URDU.samples, ...VOICE.tracks],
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
      {list.map((s) => (
        <figure key={s.id}>
          <iframe src={`https://www.youtube-nocookie.com/embed/${s.id}?rel=0`} title={s.by} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen />
          <figcaption>{s.by}</figcaption>
        </figure>
      ))}
    </div>
  )
  if (id === 'voice') return (
    <div className="cr-samples cr-s-voice">
      {list.map((s) => (
        <div key={s.src} className="cr-clip">
          <strong>{s.label}</strong>
          <audio src={s.src} controls preload="none" />
          <span className="muted">{s.answer}</span>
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
      <Code />
      <Rules />
    </Module>
  )
}
