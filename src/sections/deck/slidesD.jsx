// Deck layouts: what AI is, Jev, voice and music players, then-vs-now video, real-or-AI game, model vs harness, builders, stats
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { WHAT_AI, JEV, URDU, SPAGHETTI, GUESS, HARNESS, BUILDERS, WRONG } from '../../deckExtra.js'
import { pad } from './shared.jsx'
import { Words } from './motion.jsx'
import '../../styles/deckD.css'

// ───────── shared helpers ─────────

// True when motion should be skipped: overview thumbnails and reduced motion show the end state.
const still = (el) => !!el?.closest('.dk-thumb') || matchMedia('(prefers-reduced-motion: reduce)').matches
// <Words> steps 55ms per word, the mo-* classes 70ms per --i. First --i after a headline has risen.
const after = (from, text) => from + Math.ceil((text.split(' ').length * 55) / 70) + 1

function Top({ k, title, sub, className = '' }) {
  return (
    <header className={`dk-head dd-head ${className}`}>
      {k && <div className="dk-k mo-fade" style={{ '--i': 0 }}>{k}</div>}
      <Words as="h2" className="dk-h" text={title} from={1} />
      {sub && <p className="dk-sub mo-rise" style={{ '--i': Math.min(after(1, title), 10) }}>{sub}</p>}
    </header>
  )
}

// Counts every number inside `text` up from zero ("$11.2k", "5 to 18×"), keeping the words around them.
function CountUp({ text, delay = 0, ms = 1200 }) {
  const ref = useRef(null)
  const parts = text.split(/(\d+(?:\.\d+)?)/)
  const [p, setP] = useState(1)
  useLayoutEffect(() => {
    if (still(ref.current)) return setP(1)
    let raf; const t0 = performance.now()
    const tick = (t) => {
      const x = Math.max(0, Math.min((t - t0 - delay) / ms, 1))
      setP(1 - Math.pow(1 - x, 3))
      if (x < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [text, delay, ms])
  return (
    <span ref={ref} aria-label={text}>
      {parts.map((s, n) => {
        if (n % 2 === 0) return s
        const dec = (s.split('.')[1] || '').length
        return (+s * p).toFixed(dec)
      })}
    </span>
  )
}
const countable = (t) => /^\D*\d+(\.\d+)?\D*$/.test(t)

// P and 1–9 for media slides. Ignored in overview thumbnails and while the overview is open.
function useMediaKeys(ref, onKey) {
  const h = useRef(onKey)
  h.current = onKey
  useEffect(() => {
    const on = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return
      const el = ref.current
      if (!el || el.closest('.dk-thumb') || document.querySelector('.dk-overview')) return
      const k = e.key.toLowerCase()
      if (k === 'p') { e.preventDefault(); h.current('p') }
      else if (/^[1-9]$/.test(k)) { e.preventDefault(); h.current(+k - 1) }
    }
    addEventListener('keydown', on)
    return () => removeEventListener('keydown', on)
  }, [ref])
}

// One audio player per slide. Nothing is created or loaded until select() is called.
function useAudio() {
  const el = useRef(null)
  const [st, setSt] = useState({ n: -1, state: 'idle', p: 0 })
  const [failed, setFailed] = useState(() => new Set())
  const cur = useRef(-1)
  const stop = () => {
    const a = el.current
    if (!a) return
    el.current = null
    a.onplaying = a.onpause = a.onended = a.onerror = a.ontimeupdate = null
    a.pause(); a.removeAttribute('src'); a.load()
  }
  const select = (n, src) => {
    if (n === cur.current && el.current) {
      const a = el.current
      if (a.paused) a.play().catch(() => {}); else a.pause()
      return
    }
    stop()
    cur.current = n
    setSt({ n, state: 'loading', p: 0 })
    const a = new Audio(src)
    el.current = a
    const set = (state) => el.current === a && setSt((s) => ({ ...s, state }))
    a.onplaying = () => set('playing')
    a.onpause = () => !a.ended && set('paused')
    a.onended = () => el.current === a && setSt((s) => ({ ...s, state: 'ended', p: 1 }))
    a.ontimeupdate = () => el.current === a && a.duration && setSt((s) => ({ ...s, p: a.currentTime / a.duration }))
    a.onerror = () => {
      if (el.current !== a) return
      set('error')
      setFailed((f) => new Set(f).add(n))
    }
    a.play().catch(() => {})
  }
  useEffect(() => stop, [])
  return { ...st, failed, select, current: () => Math.max(cur.current, 0) }
}

// Animated waveform: bars bounce while `on`, sit low and quiet otherwise.
const BARS = Array.from({ length: 44 }, (_, n) => 0.25 + 0.75 * Math.abs(Math.sin(n * 1.7) * Math.cos(n * 0.43)))
function Wave({ on, p = 0, className = '' }) {
  return (
    <div className={`dd-wave ${on ? 'is-on' : ''} ${className}`} aria-hidden="true">
      <div className="dd-bars">
        {BARS.map((h, n) => <i key={n} style={{ '--h': h.toFixed(2), '--n': n }} />)}
      </div>
      <i className="dd-prog" style={{ transform: `scaleX(${p})` }} />
    </div>
  )
}

const Hint = ({ children, i = 0 }) => <p className="dd-hint mo-fade" style={{ '--i': i }}>{children}</p>

// YouTube: a thumbnail until asked, then the iframe. Unmounting the iframe stops playback.
const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
const ytSrc = (x) => `https://www.youtube-nocookie.com/embed/${x.id}?autoplay=1&start=${x.start || 0}&rel=0&modestbranding=1${x.mute ? '&mute=1' : ''}`
function YT({ item, on, onPlay, className = '', style }) {
  return (
    <div className={`dd-yt ${on ? 'is-on' : ''} ${className}`} style={style} onClick={(e) => e.stopPropagation()}>
      {on
        ? <iframe key={item.id} src={ytSrc(item)} title="Video" allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
        : (
          <button type="button" className="dd-yt-thumb" onClick={onPlay} aria-label="Play video">
            <img src={ytThumb(item.id)} alt="" draggable="false" />
            <span className="dd-play" aria-hidden="true" />
          </button>
        )}
    </div>
  )
}

const audioLabel = (state) => ({ loading: 'loading…', playing: 'playing', paused: 'paused', ended: 'ended', error: 'could not load' }[state] || '')

// ───────── 1 · Nest: AI ⊃ ML ⊃ DL ⊃ generative AI ─────────
export function Nest() {
  const w = WHAT_AI
  const R = w.rings
  const VW = 600, VH = 540, gx = 46, gt = 70, gb = 34
  const box = R.map((_, n) => ({ x: 3 + n * gx, y: 3 + n * gt, w: VW - 6 - 2 * n * gx, h: VH - 6 - n * (gt + gb), r: 60 - n * 10 }))
  const last = R.length - 1
  return (
    <div className="dd-nest">
      <header className="dd-nest-head">
        <div>
          <div className="dk-k mo-fade" style={{ '--i': 0 }}>{w.k}</div>
          <Words as="h2" className="dk-h" text={w.title} from={1} />
        </div>
        <p className="dk-sub mo-rise" style={{ '--i': 5 }}>{w.sub}</p>
      </header>
      <div className="dd-nest-main">
        <svg className="dd-rings" viewBox={`0 0 ${VW} ${VH}`} aria-hidden="true">
          {box.map((q, n) => (
            <g key={n} style={{ '--n': n }}>
              {n === last && <rect className="dd-ring-fill" x={q.x} y={q.y} width={q.w} height={q.h} rx={q.r} />}
              <rect className="dd-ring" x={q.x} y={q.y} width={q.w} height={q.h} rx={q.r} pathLength="1" />
              <text className={`dd-ring-label ${n === last ? 'is-core' : ''}`} x={q.x + q.r} y={n === last ? q.y + q.h / 2 : q.y}>{R[n].t}</text>
            </g>
          ))}
        </svg>
        <ol className="dd-nest-list">
          {R.map((x, n) => (
            <li key={x.t} style={{ '--n': n }} className={n === last ? 'is-core' : ''}>
              <span className="dd-n">{pad(n + 1)}</span>
              <div>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
                <p className="dd-ex">{x.ex}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <p className="dd-nest-note">{w.note}</p>
    </div>
  )
}

// ───────── 2 · Jev: essay answer vs bubble sheet ─────────
function useWords(text, delay, step) {
  const ref = useRef(null)
  const words = text.split(' ')
  const [n, setN] = useState(words.length)
  useLayoutEffect(() => {
    if (still(ref.current)) return setN(words.length)
    setN(0)
    let v = 0, id
    const tick = () => { v += 1; setN(v); if (v < words.length) id = setTimeout(tick, step) }
    id = setTimeout(tick, delay)
    return () => clearTimeout(id)
  }, [text, delay, step])
  return [ref, words, n]
}

function Essay({ text }) {
  const [ref, words, n] = useWords(text, 1300, 260)
  return (
    <p ref={ref} className="dd-essay" aria-label={text}>
      <span aria-hidden="true">{words.slice(0, n).join(' ')}</span>
      <span className={`dd-caret ${n >= words.length ? 'is-done' : ''}`} aria-hidden="true" />
      <span className="dd-ghost" aria-hidden="true">{n ? ' ' : ''}{words.slice(n).join(' ')}</span>
    </p>
  )
}

export function Jev({ b }) {
  const j = JEV
  const [lm, cls] = j.compare
  const opts = cls.ex.split(/\s{2,}/).map((s) => { const [label, pct] = s.split(/:\s*/); return { label, pct } })
  const best = opts.reduce((a, o) => (parseFloat(o.pct) > parseFloat(a.pct) ? o : a), opts[0])
  const analogy = <p key={b ? 'up' : 'down'} className="dd-analogy mo-rise" style={{ '--i': b ? 1 : 12 }}>{j.analogy}</p>
  return (
    <div className={`dd-jev ${b ? 'is-built' : ''}`}>
      <Top k={j.k} title={j.title} sub={b ? null : j.sub} />
      {!b && (
        <div className="dd-jev-cols">
          <div className="dd-jev-col mo-rise" style={{ '--i': 8 }}>
            <span className="dk-mini">{lm.tag}</span>
            <h3>{lm.t}</h3>
            <Essay text={lm.ex} />
            <p className="dd-jev-d">{lm.d}</p>
          </div>
          <div className="dd-jev-col mo-rise" style={{ '--i': 9 }}>
            <span className="dk-mini">{cls.tag}</span>
            <h3>{cls.t}</h3>
            <div className="dd-bubbles">
              {opts.map((o, n) => (
                <span key={o.label} className={`dd-bubble ${o === best ? 'on' : ''}`} style={{ '--n': n }}>
                  <i /><b>{o.label}</b><em>{o.pct}</em>
                </span>
              ))}
            </div>
            <p className="dd-jev-d">{cls.d}</p>
          </div>
        </div>
      )}
      {!b && analogy}
      {!!b && (
        <>
          {analogy}
          <div className="dd-speed mo-rise" style={{ '--i': 3 }}>
            <span className="dd-speed-big"><CountUp text={j.speed.big} delay={300} ms={1300} /></span>
            <p>{j.speed.body}</p>
          </div>
          <ol className="dd-uses">
            {j.uses.map((u, n) => <li key={u} className="mo-left" style={{ '--i': 6 + n }}><span className="dd-n">{pad(n + 1)}</span>{u}</li>)}
          </ol>
          <p className="dd-limits mo-fade" style={{ '--i': 11 }}>{j.limits}</p>
        </>
      )}
    </div>
  )
}

// ───────── 3 · Tracks: voice clips (audio) or songs (YouTube) ─────────
export function Tracks({ s, b }) {
  return s.data.stat ? <Music d={s.data} /> : <Voice d={s.data} b={b} />
}

function Voice({ d, b }) {
  const ref = useRef(null)
  const au = useAudio()
  const T = d.tracks
  useMediaKeys(ref, (k) => {
    if (k === 'p') { const n = au.current(); au.select(n, T[n].src) }
    else if (k < T.length) au.select(k, T[k].src)
  })
  const start = after(1, d.title) + 2
  return (
    <div ref={ref} className="dd-voice">
      <Top k={d.k} title={d.title} sub={d.sub} />
      <ol className="dd-tracks">
        {T.map((x, n) => {
          const me = au.n === n
          const state = me ? au.state : au.failed.has(n) ? 'error' : 'idle'
          return (
            <li key={x.src} className={`mo-left ${me ? 'is-cur' : ''} is-${state}`} style={{ '--i': start + n }}>
              <button type="button" className="dd-track-btn" onClick={(e) => { e.stopPropagation(); au.select(n, x.src) }}>
                <span className="dd-track-n">{n + 1}</span>
                <span className="dd-track-t">{x.label}</span>
              </button>
              <div className="dd-track-wave">
                <Wave on={me && state === 'playing'} p={me ? au.p : 0} />
                <span className="dd-status">{audioLabel(state)}</span>
              </div>
              <div className="dd-answer">
                {b >= 1 && <p style={{ '--r': n }}>{x.answer}<small>{x.credit}</small></p>}
              </div>
            </li>
          )
        })}
      </ol>
      <Hint i={start + T.length + 1}>P play / pause · 1–{T.length} play a clip</Hint>
    </div>
  )
}

function Music({ d }) {
  const ref = useRef(null)
  const T = d.tracks
  const [sel, setSel] = useState(0)
  const [on, setOn] = useState(false)
  const pick = (n) => { setSel(n); setOn(true) }
  useMediaKeys(ref, (k) => (k === 'p' ? setOn((v) => !v) : k < T.length && pick(k)))
  const x = T[sel]
  return (
    <div ref={ref} className="dd-music">
      <Top k={d.k} title={d.title} />
      <div className="dd-music-main">
        <div className="dd-stat mo-rise" style={{ '--i': 6 }}>
          <span className="dd-stat-big"><CountUp text={d.stat.big} delay={600} /></span>
          <p>{d.stat.body}</p>
        </div>
        <ol className="dd-songs">
          {T.map((t, n) => (
            <li key={t.id} className={`mo-left ${n === sel ? 'is-cur' : ''}`} style={{ '--i': 8 + n }}>
              <button type="button" onClick={(e) => { e.stopPropagation(); pick(n) }}>
                {n === sel && on ? <Wave on className="dd-mini-wave" /> : <span className="dd-n">{pad(n + 1)}</span>}<span>{t.t}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="dd-music-stage mo-blur" style={{ '--i': 9 }}>
          <YT item={x} on={on} onPlay={() => setOn(true)} />
          <p key={sel} className="dd-song-d">{x.d}</p>
        </div>
      </div>
      <div className="dd-music-foot">
        <p className="dd-caveat mo-fade" style={{ '--i': 15 }}>{d.caveat}</p>
        <Hint i={16}>P play / pause · 1–{T.length} play a song</Hint>
      </div>
    </div>
  )
}

// ───────── 4 · Urdu ─────────
export function Urdu() {
  const u = URDU
  const ref = useRef(null)
  const au = useAudio()
  const play = () => au.select(0, u.sample.src)
  useMediaKeys(ref, (k) => (k === 'p' || k === 0) && play())
  const state = au.n === 0 ? au.state : 'idle'
  const start = after(1, u.title)
  return (
    <div ref={ref} className="dd-urdu">
      <Top k={u.k} title={u.title} />
      <div className="dd-urdu-cards">
        {u.items.map((x, n) => (
          <div key={x.t} className="dd-urdu-card mo-rise" style={{ '--i': start + n * 1.5 }}>
            <i className="dd-rule mo-draw-x" style={{ '--i': start + n * 1.5 }} />
            <span className="dk-mini">{x.k}</span>
            <h3>{x.t}</h3>
            <p>{x.d}</p>
          </div>
        ))}
      </div>
      <div className={`dd-sample is-${state}`}>
        <div className="dd-sample-ctl mo-rise" style={{ '--i': start + 6 }}>
          <span className="dk-mini">{u.sample.label}</span>
          <div className="dd-sample-row">
            <button type="button" className="dd-pbtn" onClick={(e) => { e.stopPropagation(); play() }} aria-label="Play the Urdu line">
              <i className={state === 'playing' ? 'is-pause' : ''} />
            </button>
            {state === 'error' ? <span className="dd-status">could not load</span> : <Wave on={state === 'playing'} p={au.p} />}
          </div>
          <span className="dd-hint">P play / pause{state !== 'idle' && state !== 'error' ? ` · ${audioLabel(state)}` : ''}</span>
        </div>
        {u.sample.text && <p className="dd-urdu-text mo-blur" style={{ '--i': start + 7 }} dir="rtl" lang="ur">{u.sample.text}</p>}
      </div>
    </div>
  )
}

// ───────── 5 · Compare: then and now ─────────
export function Compare() {
  const c = SPAGHETTI
  const ref = useRef(null)
  const [on, setOn] = useState(null)
  const last = useRef(0)
  const sides = [c.left, c.right]
  const play = (n) => { last.current = n; setOn(n) }
  useMediaKeys(ref, (k) => {
    if (k === 'p') setOn((v) => (v === null ? last.current : null))
    else if (k < 2) play(k)
  })
  const start = after(1, c.title) + 2
  return (
    <div ref={ref} className="dd-compare">
      <Top k={c.k} title={c.title} sub={c.sub} />
      <div className="dd-pair">
        {sides.map((x, n) => (
          <figure key={x.id} className="dd-side" style={{ '--i': start + n * 4 }}>
            <span className="dd-year mo-rise" style={{ '--i': start + n * 4 }}>{x.tag}</span>
            <YT item={x} on={on === n} onPlay={() => play(n)} className="mo-blur" style={{ '--i': start + n * 4 + 1 }} />
            <figcaption className="mo-fade" style={{ '--i': start + n * 4 + 2 }}>{x.d}</figcaption>
          </figure>
        ))}
        <div className="dd-arrow" aria-hidden="true"><i /><b /></div>
      </div>
      <div className="dd-compare-foot">
        <p className="dd-caveat mo-fade" style={{ '--i': start + 9 }}>{c.note}</p>
        <Hint i={start + 10}>1 play left · 2 play right · P pause</Hint>
      </div>
    </div>
  )
}

// ───────── 6 · Guess: real or AI ─────────
export function Guess({ b }) {
  const g = GUESS
  const ref = useRef(null)
  const n = Math.min(Math.floor(b / 2), g.items.length - 1)
  const shown = b % 2 === 1
  const x = g.items[n]
  const [on, setOn] = useState(false)
  useEffect(() => setOn(false), [n])
  useMediaKeys(ref, (k) => k === 'p' && x.kind === 'youtube' && setOn((v) => !v))
  const ans = x.answer
  return (
    <div ref={ref} className={`dd-guess ${shown ? 'is-shown' : ''}`}>
      <div key={n} className="dd-guess-media">
        {x.kind === 'image'
          ? <img className="dd-guess-img" src={x.src} alt="" draggable="false" />
          : on
            ? <iframe src={ytSrc(x)} title="Video" allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
            : (
              <>
                <img className="dd-guess-img" src={ytThumb(x.id)} alt="" draggable="false" />
                <button type="button" className="dd-guess-play" onClick={(e) => { e.stopPropagation(); setOn(true) }} aria-label="Play video">
                  <span className="dd-play" aria-hidden="true" />
                </button>
              </>
            )}
      </div>
      <div className="dd-guess-shade" aria-hidden="true" />
      <header className="dd-guess-top">
        <div>
          <Words as="h2" className="dk-h" text={g.title} from={1} />
          <p className="dk-sub mo-rise" style={{ '--i': 4 }}>{g.sub}</p>
        </div>
        <span key={n} className="dd-guess-count mo-pop" style={{ '--i': 0 }}>{n + 1} / {g.items.length}</span>
      </header>
      {x.kind === 'youtube' && !shown && <span className="dd-hint dd-guess-hint">P play / pause</span>}
      {shown && (
        <div key={`r${n}`} className="dd-verdict">
          <span className={`dd-stamp is-${ans}`}>
            {ans === 'both'
              ? <><b className="is-real">{g.labels[ans]}</b><b className="is-ai" aria-hidden="true">{g.labels[ans]}</b></>
              : <b>{g.labels[ans]}</b>}
          </span>
          <p className="dd-what">{x.what}</p>
          <p className="dd-credit">{x.credit}</p>
        </div>
      )}
    </div>
  )
}

// ───────── 7 · Harness: brain and body ─────────
const TICKS = [
  [140, 40, 0, -1], [280, 40, 0, -1], [420, 40, 0, -1],
  [520, 150, 1, 0], [520, 290, 1, 0],
  [420, 420, 0, 1], [280, 420, 0, 1], [140, 420, 0, 1],
  [40, 150, -1, 0], [40, 290, -1, 0],
]
export function Harness() {
  const h = HARNESS
  const eq = h.quote.text.split(/\s*([=+])\s*/)
  const [model, harness] = h.parts
  return (
    <div className="dd-harness">
      <div className="dk-k mo-fade" style={{ '--i': 0 }}>{h.k}</div>
      <div className="dd-eq" aria-label={h.quote.text}>
        {eq.map((t, n) => (
          <span key={n} className={`dd-eq-${n % 2 ? 'op' : 'term'} ${t === model.t ? 'is-model' : ''}`} style={{ '--n': n }} aria-hidden="true">{t}</span>
        ))}
        <cite className="mo-fade" style={{ '--i': 12 }}>{h.quote.by}</cite>
      </div>
      <div className="dd-hmain">
        <svg className="dd-body" viewBox="0 0 560 460" aria-hidden="true">
          <circle className="dd-halo" cx="280" cy="230" r="70" />
          <circle className="dd-core" cx="280" cy="230" r="70" />
          <text className="dd-core-label" x="280" y="230">{model.t}</text>
          <rect className="dd-shell" x="40" y="40" width="480" height="380" rx="56" pathLength="1" />
          {TICKS.map(([x, y, dx, dy], n) => (
            <g key={n} className="dd-tick" style={{ '--n': n }}>
              <line x1={x + dx * 6} y1={y + dy * 6} x2={x + dx * 34} y2={y + dy * 34} pathLength="1" />
              <circle cx={x + dx * 40} cy={y + dy * 40} r="5" />
            </g>
          ))}
          <text className="dd-shell-label" x="96" y="40">{harness.t}</text>
        </svg>
        <div className="dd-parts">
          {h.parts.map((x, n) => (
            <div key={x.t} className={`dd-part is-${n ? 'body' : 'brain'}`}>
              <span className="dk-mini">{x.tag}</span>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
              <p className="dd-part-ex">{x.ex}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="dd-point">{h.point}</p>
    </div>
  )
}

// ───────── 8 · Stories: young builders ─────────
export function Stories({ b }) {
  const s = BUILDERS
  const start = after(1, s.title) + 2
  return (
    <div className="dd-stories">
      <Top k={s.k} title={s.title} sub={s.sub} />
      <div className="dd-people">
        {s.items.map((x, n) => {
          const solid = /^reported/i.test(x.src)
          return (
            <div key={x.app} className="dd-person mo-rise" style={{ '--i': start + n * 1.5 }}>
              <span className="dd-who">{x.who}</span>
              <h3>{x.app}</h3>
              <p className="dd-what-d">{x.what}</p>
              <span className="dd-money mo-pop" style={{ '--i': start + 6 + n * 1.5 }}>{x.money}</span>
              <span className={`dd-src ${solid ? 'is-solid' : 'is-self'}`}>{x.src}</span>
            </div>
          )
        })}
      </div>
      {b < 1 && (
        <div className="dd-shots">
          {s.items.map((x, n) => (
            <div key={x.app} className={`dd-shot mo-rise ${x.shots.length > 1 ? 'is-phones' : ''}`} style={{ '--i': start + 8 + n * 1.5 }}>
              {x.shots.map((src) => <img key={src} src={src} alt={`${x.app} interface`} />)}
            </div>
          ))}
        </div>
      )}
      <div className="dd-bonus" hidden={b < 1}>
        {b >= 1 && (
          <>
            {s.bonus.map((x, n) => (
              <div key={x.t} className="dd-bonus-item mo-rise" style={{ '--i': n * 2 }}>
                <span className="dk-mini">{x.k}</span>
                <h4>{x.t}</h4>
                <p>{x.d}</p>
              </div>
            ))}
            <p className="dd-caution mo-fade" style={{ '--i': 5 }}>{s.caution}</p>
          </>
        )}
      </div>
    </div>
  )
}

// ───────── 9 · Stats: how much code AI writes ─────────
export function Stats() {
  const w = WRONG
  const n0 = w.stat.length
  return (
    <div className="dd-stats">
      <div className="dk-k mo-fade" style={{ '--i': 0 }}>{w.k}</div>
      <div className="dd-nums">
        {w.stat.map((x, n) => (
          <div key={x.d} className="dd-num" style={{ '--i': 1 + n * 2 }}>
            <span className="dd-num-big mo-pop" style={{ '--i': 1 + n * 2 }}>
              {countable(x.big) ? <CountUp text={x.big} delay={200 + n * 140} ms={1400} /> : x.big}
            </span>
            <i className="dd-rule mo-draw-x" style={{ '--i': 2 + n * 2 }} />
            <p className="mo-rise" style={{ '--i': 2 + n * 2 }}>{x.d}</p>
            <span className="dd-num-src mo-fade" style={{ '--i': 3 + n * 2 }}>{x.src}</span>
          </div>
        ))}
      </div>
      <p className="dd-line mo-wipe" style={{ '--i': 3 + n0 * 2 }}>{w.line}</p>
    </div>
  )
}
