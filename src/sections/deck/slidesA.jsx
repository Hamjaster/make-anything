// Deck layouts: title, hook, statement, agenda, module opener, quote, formula, predict
import { useLayoutEffect, useRef, useState } from 'react'
import { EVENT, MODULES, HOOK, AGENDA, WORKS } from '../../content.js'
import { MOD, pad, sentences } from './shared.jsx'
import { Words } from './motion.jsx'
import '../../styles/deckA.css'

// True when motion should be skipped: overview thumbnails and reduced motion show the end state.
const still = (el) => !!el?.closest('.dk-thumb') || matchMedia('(prefers-reduced-motion: reduce)').matches

// Reveals `text` one character at a time after `delay` ms, `step` ms per character.
function useTyped(text, delay, step) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useLayoutEffect(() => {
    if (still(ref.current)) return setN(text.length)
    let raf; const t0 = performance.now()
    const tick = (t) => {
      const k = Math.max(0, Math.min(text.length, Math.floor((t - t0 - delay) / step)))
      setN(k)
      if (k < text.length) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [text, delay, step])
  return [ref, n]
}

// Typed text that keeps its final layout: the untyped rest is laid out but invisible, the caret sits between.
function Typed({ text, delay = 300, step = 30, className = '', as: Tag = 'span' }) {
  const [ref, n] = useTyped(text, delay, step)
  return (
    <Tag ref={ref} className={`da-typed ${className}`} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, n)}</span>
      <span className="da-caret" aria-hidden="true" />
      <span className="da-ghost" aria-hidden="true">{text.slice(n)}</span>
    </Tag>
  )
}

// Counts minutes from 0 up to `to`, shown as h:mm.
function Clock({ to, delay = 0, ms = 900 }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useLayoutEffect(() => {
    if (still(ref.current)) return setV(to)
    let raf; const t0 = performance.now()
    const tick = (t) => {
      const p = Math.max(0, Math.min((t - t0 - delay) / ms, 1))
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, delay, ms])
  return <span ref={ref}>{Math.floor(v / 60)}:{pad(v % 60)}</span>
}

const toMins = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }

// Slide header with the kicker fading in and the headline rising word by word.
const AHead = ({ k, title }) => (
  <header className="dk-head da-head">
    {k && <div className="dk-k mo-fade" style={{ '--i': 0 }}>{k}</div>}
    <Words as="h2" className="dk-h da-w" text={title} from={2} />
  </header>
)

export function Title() {
  return (
    <div className="dk-title da-title">
      <div className="da-aurora" aria-hidden="true">
        {MODULES.map((m, n) => <i key={m.id} style={{ '--c': m.color, '--n': n }} />)}
      </div>
      <div className="da-kick mo-fade" style={{ '--i': 0 }}>{EVENT.org} · {EVENT.length}</div>
      <h1 aria-label={EVENT.name}>
        {[...EVENT.name].map((ch, n) => (
          <span key={n} className="da-ch" aria-hidden="true"><span style={{ '--n': n }}>{ch === ' ' ? ' ' : ch}</span></span>
        ))}
        <span className="da-dot" aria-hidden="true" style={{ '--n': EVENT.name.length }}>.</span>
      </h1>
      <p className="dk-tagline mo-blur" style={{ '--i': 9 }}>{EVENT.tagline}</p>
      <div className="dk-title-foot">
        {EVENT.host.name ? (
          <div className="dk-host mo-fade" style={{ '--i': 10 }}><b>{EVENT.host.name}</b>{EVENT.host.role && <span>{EVENT.host.role}</span>}</div>
        ) : null}
        <div className="da-chips">
          {MODULES.map((m, n) => (
            <span key={m.id} style={{ '--c': m.color, '--n': n }}><i /><b>{m.nav}</b></span>
          ))}
        </div>
      </div>
    </div>
  )
}

export const Choice = () => (
  <>
    <header className="dk-head da-head">
      <div className="dk-k mo-fade" style={{ '--i': 0 }}>{HOOK.eyebrow}</div>
      <Typed as="h2" className="dk-h da-q" text={HOOK.question} delay={350} step={38} />
    </header>
    <div className="da-choice">
      {HOOK.options.map((o, n) => (
        <div key={o.k} className="da-opt" style={{ '--c': o.color, '--n': n }}>
          <span className="da-letter">{o.k}</span>
          <h3>{o.title}</h3>
          <p>{o.body}</p>
        </div>
      ))}
    </div>
  </>
)

export function Demo() {
  const text = HOOK.demo.prompt, delay = 900, step = 18
  return (
    <div className="dk-center">
      <AHead k={HOOK.demo.k} title={HOOK.demo.title} />
      <div className="da-demo mo-fade" style={{ '--i': 6, '--t': `${delay + text.length * step}ms` }}>
        <Typed className="da-prompt" text={text} delay={delay} step={step} />
        <div className="da-track" aria-hidden="true"><i /><b /></div>
      </div>
    </div>
  )
}

// The serif line: wiped in left to right, then underlined by a line that draws itself.
const Accent = ({ text, i }) => (
  <em className="da-accent" style={{ '--i': i }}><span>{text}</span><i aria-hidden="true" /></em>
)

export function Statement({ s }) {
  if (s.lines) {
    const n = s.lines[0].split(' ').length
    return (
      <div className="dk-center">
        <p className="dk-statement da-statement"><Words className="da-w" text={s.lines[0]} /> <Accent text={s.lines[1]} i={n} /></p>
        {s.sub && <p className="dk-statement-sub da-sub mo-fade" style={{ '--i': n + 8 }}><i aria-hidden="true" />{s.sub}</p>}
      </div>
    )
  }
  const all = sentences(s.text), last = all.pop(), lead = all.join(' ')
  return (
    <div className="dk-center">
      <p className="dk-statement dk-long da-long"><Words className="da-w" text={lead} /> <Accent text={last} i={9} /></p>
    </div>
  )
}

export function Agenda() {
  const total = AGENDA.rows.reduce((a, r) => a + r.mins, 0)
  let at = 0
  return (
    <>
      <AHead k={AGENDA.eyebrow} title={AGENDA.title} />
      <div className="da-bar" aria-hidden="true">
        {AGENDA.rows.map((r) => {
          const start = at; at += r.mins
          return <i key={r.time} style={{ flexGrow: r.mins, '--c': MOD[r.module]?.color || 'var(--faint)',
            '--s': `${(start / total) * 1100}ms`, '--l': `${(r.mins / total) * 1100}ms` }} />
        })}
      </div>
      <ol className="dk-agenda da-agenda">
        {AGENDA.rows.map((r, n) => {
          const m = MOD[r.module]
          return (
            <li key={r.time} className="mo-left" style={{ '--c': m?.color || 'var(--muted)', '--i': n + 8 }}>
              <span className="dk-time"><Clock to={toMins(r.time)} delay={680 + n * 70} /></span>
              <b>{m ? <><small>{m.n}</small>{m.title}</> : r.title}</b>
              <span className="dk-act">{r.activity}</span>
              <span className="dk-mins">{r.mins} min</span>
            </li>
          )
        })}
      </ol>
    </>
  )
}

export const Opener = ({ m }) => (
  <div className="dk-opener da-opener">
    <div className="da-sweep" aria-hidden="true" />
    <div className="da-bign" aria-hidden="true">
      <svg viewBox="0 0 760 560"><text x="380" y="512" textAnchor="middle">{m.n}</text></svg>
    </div>
    <div>
      <div className="dk-k mo-fade" style={{ '--i': 3 }}>Module {m.n} · {m.mins} min</div>
      <Words as="h2" className="da-w" text={m.title} from={6} />
      <p className="mo-fade" style={{ '--i': 12 }}>{m.line}<em>{m.lineEm}</em>{m.lineEnd}</p>
    </div>
  </div>
)

export const Quote = () => (
  <div className="dk-center dk-quote da-quote">
    <span className="da-mark" aria-hidden="true">“</span>
    <Words as="blockquote" className="da-w" text={WORKS.quote.text} from={2} />
    <div className="da-cite"><i className="mo-draw-x" style={{ '--i': 13 }} /><cite className="mo-left" style={{ '--i': 15 }}>{WORKS.quote.by}</cite></div>
    <p className="mo-fade" style={{ '--i': 18 }}>{WORKS.afterQuote}</p>
  </div>
)

export function Formula() {
  const f = WORKS.formula, lead = f.title.split(' = ')[0]
  return (
    <div className="da-formula">
      <div className="dk-k mo-fade" style={{ '--i': 0 }}>{f.k}</div>
      <h2 className="da-lead"><Words className="da-w" text={lead} from={1} /><span className="da-eq mo-fade" style={{ '--i': 4 }}>=</span></h2>
      <div className="da-terms">
        {f.parts.map((p, n) => (
          <div key={p.n} className="da-term" style={{ '--n': n }}>
            {n > 0 && <span className="da-x" aria-hidden="true">×</span>}
            <div>
              <span className="dk-num">{p.n}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="dk-note da-note">{f.note}</p>
    </div>
  )
}

export function Predict({ b }) {
  const p = WORKS.predict, last = p.steps.length - 1, lie = b > 0
  return (
    <>
      <AHead k={p.k} title={p.title} />
      <div className="da-predict">
        {p.steps.map((st, n) => (
          <div key={st.text} className={`da-pred ${n === last && lie ? 'lie' : ''}`} style={{ '--n': n }}>
            {n === last && lie && <span className="da-warn" aria-hidden="true" />}
            <p>{st.text} <span className="da-blank">{st.options[0].w}{n === last && lie && <i className="da-strike" aria-hidden="true" />}</span><span className="da-caret" aria-hidden="true" /></p>
            <div className="da-bars">
              {st.options.map((o, k) => (
                <span key={o.w} style={{ '--p': o.p, '--k': k }}><b>{o.w}</b><i /><em>{o.p}%</em></span>
              ))}
            </div>
          </div>
        ))}
        {lie && <p className="da-reveal">{p.reveals[last]}</p>}
      </div>
    </>
  )
}
