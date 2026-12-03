// Deck layouts: cards, diffusion, CRAFT, before/after, list, steps, image anatomy, code reveal
import { useLayoutEffect, useRef, useState } from 'react'
import { WORKS, PROMPT, CREATE } from '../../content.js'
import { pad } from './shared.jsx'
import { Words } from './motion.jsx'
import '../../styles/deckB.css'

// <Words> steps 55ms per word, the mo-* classes 70ms per --i. This returns the first --i after a headline has risen.
const after = (from, text) => from + Math.ceil((text.split(' ').length * 55) / 70) + 1

// Animated header: kicker, word-by-word headline, then the sub. Long headlines get a smaller size.
function Hd({ k, title, sub }) {
  return (
    <header className={`dk-head db-head ${title.length > 70 ? 'db-long' : ''}`}>
      {k && <div className="dk-k mo-fade" style={{ '--i': 0 }}>{k}</div>}
      <Words as="h2" className="dk-h" text={title} from={1} />
      {sub && <p className="dk-sub mo-rise" style={{ '--i': Math.min(after(1, title), 12) }}>{sub}</p>}
    </header>
  )
}

// A looping step counter for signature animations. `ms` is how long each step lasts.
// Thumbnails and reduced motion sit on the `end` step, so they show the finished picture.
function useLoop(ms, end) {
  const ref = useRef(null)
  const [st, setSt] = useState(0)
  const [still, setStill] = useState(false)
  useLayoutEffect(() => {
    if (ref.current?.closest('.dk-thumb') || matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); return }
    let n = 0, id
    const tick = () => { id = setTimeout(() => { n = (n + 1) % ms.length; setSt(n); tick() }, ms[n]) }
    tick()
    return () => clearTimeout(id)
  }, [])
  return [ref, still ? end : st]
}

// ───────── cards ─────────
// Tiny glyphs for the four mediums: image, video, voice, music. Strokes draw themselves after the card lands.
const S = (p) => <path pathLength="1" className="db-stroke" {...p} />
const GLYPHS = [
  <>{S({ d: 'M8 12h48v40H8z' })}{S({ d: 'M8 46l14-14 10 10 8-8 16 16' })}<circle className="db-g-pop" cx="42" cy="22" r="5" /></>,
  <>{S({ d: 'M8 14h48v36H8z' })}<path className="db-g-pop db-g-fill" d="M27 23v18l15-9z" /></>,
  <>{[14, 24, 34, 44, 54].map((x, n) => <rect key={x} className="db-g-bar" x={x - 2.5} y="14" width="5" height="36" rx="2.5" style={{ '--b': n }} />)}</>,
  <>{S({ d: 'M22 46V14l28-6v32' })}<circle className="db-g-pop db-g-fill" cx="17" cy="46" r="6" /><circle className="db-g-pop db-g-fill" cx="45" cy="40" r="6" /></>,
]

export function Cards({ s }) {
  const mediums = s.items.length === CREATE.mediums.length && s.items.every((x, n) => x.t === CREATE.mediums[n].t)
  const start = Math.min(after(1, s.title), 9)
  return (
    <>
      <Hd k={s.k} title={s.title} sub={s.sub} />
      <div className={`dk-grid c${s.cols} db-cards`}>
        {s.items.map((x, n) => (
          <div key={x.t} className="db-card" style={{ '--i': start + n * 1.6 }}>
            <i className="db-rule" />
            {mediums && <svg className="db-glyph" viewBox="0 0 64 64" aria-hidden="true">{GLYPHS[n]}</svg>}
            {s.numbered && <span className="db-num">{pad(n + 1)}</span>}
            {x.k && <span className="dk-mini">{x.k}</span>}
            <h3>{x.t}</h3>
            <p>{x.d}</p>
            {x.foot && <span className="dk-foot">{x.foot}</span>}
          </div>
        ))}
      </div>
    </>
  )
}

// ───────── diffusion: the lighthouse resolves out of static in five steps, holds, then dissolves again ─────────
const Lighthouse = () => (
  <svg className="db-scene" viewBox="0 0 600 600" aria-hidden="true">
    <defs>
      <linearGradient id="db-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a1b5e" /><stop offset="0.42" stopColor="#c94f8a" /><stop offset="0.6" stopColor="#ff8a4c" /><stop offset="0.66" stopColor="#ffc56b" />
      </linearGradient>
      <linearGradient id="db-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a2a5c" /><stop offset="1" stopColor="#120d1c" /></linearGradient>
      <radialGradient id="db-glow"><stop offset="0" stopColor="#fff3c4" /><stop offset="1" stopColor="#fff3c4" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width="600" height="400" fill="url(#db-sky)" />
    <circle cx="410" cy="388" r="64" fill="#ffd98a" />
    <rect y="396" width="600" height="204" fill="url(#db-sea)" />
    {[[350, 420, 120], [370, 446, 80], [384, 474, 52], [394, 504, 32]].map(([x, y, w]) => <rect key={y} x={x} y={y} width={w} height="4" rx="2" fill="#ffd98a" opacity="0.55" />)}
    <path d="M0 318 L70 300 L150 312 L205 350 L240 420 L262 600 L0 600Z" fill="#0c0912" />
    <path d="M120 186 L560 120 L560 250Z" fill="#fff3c4" opacity="0.14" />
    <path d="M100 302 L140 302 L134 196 L106 196Z" fill="#f4f4f6" />
    <path d="M104 268 L136 268 L135 248 L105 248Z M107 222 L133 222 L133 204 L107 204Z" fill="#e2445c" />
    <rect x="98" y="190" width="44" height="7" fill="#1a1424" />
    <rect x="107" y="166" width="26" height="24" fill="#ffe7a0" />
    <path d="M102 168 L120 148 L138 168Z" fill="#1a1424" />
    <circle cx="120" cy="178" r="44" fill="url(#db-glow)" opacity="0.8" />
  </svg>
)

export function Diffusion() {
  const d = WORKS.diffusion
  const [ref, st] = useLoop([1900, 1100, 1100, 1100, 5200], 4)
  const sub = after(1, d.title)
  return (
    <div className="db-diff" ref={ref} data-st={st}>
      <div>
        <Hd k={d.k} title={d.title} sub={d.body} />
        <ol className="db-stages">
          {d.stages.map((x, n) => (
            <li key={x} className={`mo-left ${n === st ? 'on' : ''} ${n < st ? 'done' : ''}`} style={{ '--i': sub + 2 + n }}>{x}</li>
          ))}
        </ol>
      </div>
      <figure className="db-pic mo-blur" style={{ '--i': 3 }}>
        <div className="db-frame"><Lighthouse /><i className="db-static" /></div>
        <figcaption>“{d.prompt}”</figcaption>
      </figure>
    </div>
  )
}

// ───────── C.R.A.F.T.: letters drop, then each line unfolds while its letter glows ─────────
export function Craft() {
  const c = PROMPT.craft
  return (
    <>
      <Hd k={c.k} title={c.title} sub={c.sub} />
      <div className="db-craft">
        {c.parts.map((p, n) => (
          <div key={p.l} className="db-cr" style={{ '--n': n }}>
            <span className="db-drop"><span className="db-L">{p.l}</span></span>
            <i className="db-cr-line" />
            <h3>{p.t}</h3>
            <p>{p.d}</p>
            <p className="db-ex">“{p.ex}”</p>
          </div>
        ))}
      </div>
    </>
  )
}

// ───────── before / after: the lazy prompt is struck out, then the real brief writes itself in ─────────
export function BeforeAfter({ s }) {
  const f = PROMPT.flips
  const words = s.card.after.split(' ')
  return (
    <>
      <Hd k={f.k} title={f.title} />
      <div className="db-ba">
        <div className="db-before mo-fade" style={{ '--i': 6 }}>
          <span className="dk-mini">Before</span>
          <p><span className="db-strike-wrap">{s.card.before}<i className="db-strike" /></span></p>
        </div>
        <svg className="db-arrow" viewBox="0 0 160 40" aria-hidden="true">
          <path pathLength="1" className="db-stroke" d="M4 20 H150 M136 8 L152 20 L136 32" />
        </svg>
        <div className="db-after">
          <span className="dk-mini mo-fade" style={{ '--i': 22 }}>After</span>
          <p>
            {words.map((w, n) => <span key={n} className="db-w" style={{ '--w': n }}>{w} </span>)}
            <i className="db-caret" style={{ '--w': words.length }} />
          </p>
        </div>
      </div>
    </>
  )
}

// ───────── list: rows slide in, numbers pop, a hairline draws under each ─────────
export function List({ s }) {
  const start = Math.min(after(1, s.title), 8) + (s.sub ? 1 : 0)
  return (
    <>
      <Hd k={s.k} title={s.title} sub={s.sub} />
      <ol className="db-list">
        {s.items.map((x, n) => {
          const i = start + n * 1.4
          return (
            <li key={x} className="mo-left" style={{ '--i': i }}>
              <span className="db-n mo-pop" style={{ '--i': i + 1.5 }}>{pad(n + 1)}</span>
              <span>{x}</span>
              <i className="db-hair mo-draw-x" style={{ '--i': i + 2.5 }} />
            </li>
          )
        })}
      </ol>
    </>
  )
}

// ───────── steps: a line draws from node to node, each node lights as it arrives ─────────
// lead: the first item is a quoted prompt shown above the remaining steps.
export function Steps({ s }) {
  const items = s.items.slice(s.lead ? 1 : 0)
  const at = Math.min(after(1, s.title), 9) + (s.sub ? 2 : 0) + (s.lead ? 2 : 0)
  return (
    <>
      <Hd k={s.k} title={s.title} sub={s.sub} />
      {s.lead && (
        <div className="db-lead mo-rise" style={{ '--i': at - 2 }}><span className="dk-mini">{s.items[0].t}</span><p>{s.items[0].d}</p></div>
      )}
      <div className="db-steps" style={{ '--cols': items.length, '--t0': `${120 + at * 70}ms` }}>
        <div className="db-track"><i className="db-track-fill" /><b className="db-pulse" /></div>
        <ol>
          {items.map((x, n) => (
            <li key={x.t} style={{ '--n': n }}>
              <span className="db-node">{pad(n + 1)}</span>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}

// ───────── anatomy: the prompt assembles itself part by part, on a loop ─────────
export function Anatomy() {
  const a = CREATE.image
  const n = a.parts.length
  // step 0: all dim; 1..n: part (step-1) lights up; n+1: whole prompt holds
  const [ref, st] = useLoop([1700, ...a.parts.map(() => 1500), 4000], n + 1)
  const cls = (i) => (i === st - 1 ? 'on' : i < st - 1 || st === n + 1 ? 'lit' : '')
  return (
    <div ref={ref} className="db-anat">
      <Hd k={a.k} title={a.title} />
      <p className="db-sentence mo-fade" style={{ '--i': 6 }}>
        {a.parts.map((p, i) => (
          <span key={p.t} className={`db-seg ${cls(i)}`}><sup>{pad(i + 1)}</sup>{p.ex}{i < n - 1 ? ', ' : ''}</span>
        ))}
      </p>
      <ol className="db-parts" style={{ '--cols': n }}>
        {a.parts.map((p, i) => (
          <li key={p.t} className={`mo-rise ${cls(i)}`} style={{ '--i': 8 + i }}>
            <i className="db-part-line" />
            <span className="dk-mini">{pad(i + 1)} · {p.t}</span>
            <p>{p.d}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

// ───────── code: the peak. Text in → code typing itself → anything, then eight outputs ─────────
export function Code() {
  const c = CREATE.code
  const [inn, out, any] = c.rule.split('→').map((x) => x.trim())
  const lines = c.items.slice(0, 4).map((x) => `make("${x.t.toLowerCase()}")`)
  const last = c.items.length - 1
  return (
    <div className="db-code">
      <div className="dk-k mo-fade" style={{ '--i': 0 }}>{c.k}</div>
      <Words as="h2" className="db-code-h" text={c.title} from={1} />
      <div className="db-pipe">
        <span className="db-in">{inn}</span>
        <span className="db-pipe-arrow a1"><i /><b className="db-pulse" /></span>
        <figure className="db-codebox">
          <figcaption>{out}</figcaption>
          <pre>{lines.map((l, n) => (
            <span key={n} className="db-type" style={{ '--l': n }}>{[...l].map((ch, k) => <span key={k} style={{ '--k': k }}>{ch}</span>)}</span>
          ))}</pre>
        </figure>
        <span className="db-pipe-arrow a2"><i /><b className="db-pulse" /></span>
        <span className="db-any">{any}</span>
      </div>
      <div className="db-outs">
        {c.items.map((x, n) => (
          <div key={x.t} className={n === last ? 'db-out db-route' : 'db-out'} style={{ '--n': n }}>
            <h3>{x.t}</h3><p>{x.how}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
