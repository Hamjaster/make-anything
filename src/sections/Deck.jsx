// Projector deck. Designed at 1920×1080 and scaled to fit, so type is identical on any screen.
import { useEffect, useState } from 'react'
import {
  EVENT, MODULES, HOOK, AGENDA, WORKS, PROMPT, CREATE, BUILD, WISELY, CHALLENGE, FOOTER, PLAN,
} from '../content.js'
import '../styles/deck.css'
import '../styles/deck-motion.css'
import { WHAT_AI, JEV, VOICE, URDU, MUSIC, SPAGHETTI, GUESS, HARNESS, BUILDERS, WRONG, OPEN, FREE, OPENCODE } from '../deckExtra.js'
import { Nest, Jev, Tracks, Urdu, Compare, Guess, Harness, Stories, Stats } from './deck/slidesD.jsx'
import { H, MOD, TALK, W, clock, closeRow, hookRow, minsOf, pad, rowOf, sentences, siteUrl } from './deck/shared.jsx'
import { Title, Choice, Demo, Statement, Agenda, Opener, Quote, Formula, Predict } from './deck/slidesA.jsx'
import { Cards, Diffusion, Craft, BeforeAfter, List, Steps, Anatomy, Code } from './deck/slidesB.jsx'
import { Ladder, Agent, Sort, Tutor, Activity, Challenge, Close } from './deck/slidesC.jsx'


// ───────── slides: m = module id (accent + talk), talk = indices into that module's talk lines ─────────
const opener = (id) => ({ type: 'opener', m: id, label: MOD[id].title, notes: [rowOf(id).detail] })
const SLIDES = [
  { type: 'title', label: EVENT.name, notes: [hookRow.detail] },
  { type: 'choice', label: HOOK.question, notes: [hookRow.detail] },
  { type: 'demo', label: HOOK.demo.title, notes: [HOOK.demo.body] },
  { type: 'statement', label: 'Statement', text: HOOK.statement, notes: [hookRow.detail] },
  { type: 'agenda', label: AGENDA.title, notes: AGENDA.rows.map((r) => `${r.time} · ${r.title || MOD[r.module].title}: ${r.leave}`) },

  opener('works'),
  { type: 'nest', m: 'works', label: WHAT_AI.title, notes: WHAT_AI.notes },
  { type: 'quote', m: 'works', label: 'Quote', talk: [0] },
  { type: 'formula', m: 'works', label: WORKS.formula.title, talk: [1] },
  { type: 'predict', m: 'works', label: WORKS.predict.title, talk: [2, 3], builds: 1 },
  { type: 'cards', m: 'works', label: WORKS.myths.title, k: WORKS.myths.k, title: WORKS.myths.title, cols: 4,
    items: WORKS.myths.cards.map((c) => ({ k: 'Myth', t: c.before, d: c.after })), talk: [4] },
  { type: 'diffusion', m: 'works', label: WORKS.diffusion.title, talk: [5] },
  { type: 'jev', m: 'works', label: JEV.title, notes: JEV.notes, builds: 1 },
  { type: 'activity', m: 'works', label: WORKS.activity.title, ...WORKS.activity, talk: [6] },

  opener('prompt'),
  { type: 'statement', m: 'prompt', label: 'Statement', lines: PROMPT.statement, sub: PROMPT.intern, talk: [0, 1] },
  { type: 'craft', m: 'prompt', label: PROMPT.craft.title, talk: [2] },
  { type: 'beforeafter', m: 'prompt', label: PROMPT.flips.title, card: PROMPT.flips.cards[0], talk: [3] },
  { type: 'list', m: 'prompt', label: PROMPT.followups.title, ...PROMPT.followups, talk: [4, 5] },
  { type: 'activity', m: 'prompt', label: PROMPT.activity.title, ...PROMPT.activity, talk: [6] },

  opener('create'),
  { type: 'statement', m: 'create', label: 'Statement', lines: CREATE.statement, talk: [0] },
  { type: 'cards', m: 'create', label: 'Four mediums', cols: 4, title: CREATE.statement[1],
    items: CREATE.mediums.map((x) => ({ t: x.t, d: x.d, foot: x.tools.map((tl) => tl.name).join(' · ') })),
    notes: CREATE.mediums.map((x) => `${x.t}: ${x.tip}`) },
  { type: 'tracks', m: 'create', label: VOICE.title, data: VOICE, builds: 1, notes: VOICE.notes },
  { type: 'urdu', m: 'create', label: URDU.title, notes: URDU.notes },
  { type: 'tracks', m: 'create', label: MUSIC.title, data: MUSIC, notes: MUSIC.notes },
  { type: 'anatomy', m: 'create', label: CREATE.image.title, talk: [1] },
  { type: 'steps', m: 'create', label: CREATE.video.title, k: CREATE.video.k, title: CREATE.video.title, sub: CREATE.video.sub,
    items: CREATE.video.workflow, talk: [2] },
  { type: 'compare', m: 'create', label: SPAGHETTI.title, notes: SPAGHETTI.notes },
  { type: 'guess', m: 'create', label: GUESS.title, builds: GUESS.items.length * 2 - 1, notes: GUESS.notes },
  { type: 'cards', m: 'create', label: GUESS.twist.title, k: GUESS.k, title: GUESS.twist.title, cols: 2, items: GUESS.twist.items, notes: GUESS.notes.slice(3) },
  { type: 'code', m: 'create', label: CREATE.code.title, talk: [3, 4, 5] },
  { type: 'activity', m: 'create', label: CREATE.posterBuilder.title, k: CREATE.posterBuilder.k, title: CREATE.posterBuilder.title,
    steps: CREATE.posterBuilder.steps, note: CREATE.posterBuilder.intro, talk: [6] },

  opener('build'),
  { type: 'statement', m: 'build', label: 'Statement', lines: BUILD.statement, talk: [0] },
  { type: 'ladder', m: 'build', label: BUILD.ladder.title, talk: [1, 2, 3] },
  { type: 'agent', m: 'build', label: BUILD.agent.title, talk: [4] },
  { type: 'harness', m: 'build', label: HARNESS.title, notes: HARNESS.notes.slice(0, 3) },
  { type: 'cards', m: 'build', label: HARNESS.agentsTitle, k: HARNESS.k, title: HARNESS.agentsTitle, cols: 4,
    items: HARNESS.agents.map((x) => ({ k: x.by, t: x.t, d: x.d, foot: x.free })), notes: HARNESS.notes.slice(3) },
  { type: 'steps', m: 'build', label: BUILD.meta.title, k: BUILD.meta.k, title: BUILD.meta.title, lead: true,
    items: BUILD.meta.steps, talk: [5] },
  { type: 'stories', m: 'build', label: BUILDERS.title, builds: 1, notes: BUILDERS.notes },
  { type: 'cards', m: 'build', label: WRONG.title, k: WRONG.k, title: WRONG.title, cols: 3, items: WRONG.items, notes: WRONG.notes.slice(0, 2) },
  { type: 'stats', m: 'build', label: WRONG.line, notes: WRONG.notes.slice(2) },
  { type: 'cards', m: 'build', label: 'The builders', cols: 3, title: BUILD.appBuilder.intro,
    items: BUILD.tools.map((x) => ({ k: x.by, t: x.name, d: x.d, foot: x.pub })),
    notes: [BUILD.toolsNote, ...BUILD.rules.items] },
  { type: 'activity', m: 'build', label: BUILD.appBuilder.title, k: BUILD.appBuilder.k, title: BUILD.appBuilder.title,
    steps: BUILD.appBuilder.steps, note: BUILD.toolsNote, talk: [6] },

  opener('wisely'),
  { type: 'statement', m: 'wisely', label: 'Statement', lines: WISELY.statement, talk: [0] },
  { type: 'sort', m: 'wisely', label: WISELY.sort.title, pick: [0, 2, 1, 5], builds: 1, talk: [1, 2] },
  { type: 'cards', m: 'wisely', label: WISELY.rules.title, k: WISELY.rules.k, title: WISELY.rules.title, cols: 5, numbered: true,
    items: WISELY.rules.items, talk: [3] },
  { type: 'tutor', m: 'wisely', label: WISELY.tutor.title, talk: [4] },
  { type: 'cards', m: 'wisely', label: WISELY.skills.title, k: WISELY.skills.k, title: WISELY.skills.title, cols: 5,
    items: WISELY.skills.items, talk: [5] },
  { type: 'activity', m: 'wisely', label: WISELY.pledge.title, k: WISELY.pledge.k, title: WISELY.pledge.title,
    steps: WISELY.pledge.options, note: WISELY.pledge.sub, talk: [6] },

  { type: 'cards', label: OPEN.title, k: OPEN.k, title: OPEN.title, sub: OPEN.sub, cols: 4, items: OPEN.items, notes: OPEN.notes },
  { type: 'steps', label: FREE.title, k: FREE.k, title: FREE.title, sub: FREE.sub, items: FREE.items, notes: FREE.notes },
  { type: 'steps', label: OPENCODE.title, k: OPENCODE.k, title: OPENCODE.title, sub: OPENCODE.sub, items: OPENCODE.items, notes: OPENCODE.notes },
  { type: 'challenge', label: CHALLENGE.title.join(''), notes: [closeRow.detail] },
  { type: 'close', label: FOOTER.big.join(' '), notes: [closeRow.detail] },
].map((s) => ({ ...s, notes: s.talk ? s.talk.map((n) => TALK[s.m][n]) : s.notes }))

// Self-check: every talk line lands on exactly one slide, in order.
for (const id in TALK) {
  const used = SLIDES.filter((s) => s.m === id).flatMap((s) => s.talk || [])
  console.assert(used.join() === TALK[id].map((_, n) => n).join(), `deck: talk lines for ${id} not used once in order`)
}


const LAYOUT = {
  title: Title, choice: Choice, demo: Demo, statement: Statement, agenda: Agenda, opener: Opener, quote: Quote,
  formula: Formula, predict: Predict, cards: Cards, diffusion: Diffusion, craft: Craft, beforeafter: BeforeAfter,
  list: List, steps: Steps, anatomy: Anatomy, code: Code, ladder: Ladder, agent: Agent, sort: Sort, tutor: Tutor,
  activity: Activity, challenge: Challenge, close: Close,
  nest: Nest, jev: Jev, tracks: Tracks, urdu: Urdu, compare: Compare, guess: Guess, harness: Harness, stories: Stories, stats: Stats,
}

function Slide({ s, i, b, timer }) {
  const L = LAYOUT[s.type], m = MOD[s.m]
  return (
    <section className={`dk-slide dk-${s.type}-slide`} style={m ? { '--accent': m.color } : undefined}>
      <div className="dk-body"><L s={s} m={m} b={b} timer={timer} /></div>
      <div className="dk-mark">{EVENT.logo.join('/')}</div>
      <div className="dk-count">{pad(i + 1)} / {pad(SLIDES.length)}</div>
    </section>
  )
}

// ───────── shell ─────────
const KEY = 'make-anything:deck-slide'
const startAt = () => {
  const q = +new URLSearchParams(location.search).get('slide')
  const n = q ? q - 1 : +sessionStorage.getItem(KEY) || 0
  return Math.min(Math.max(n, 0), SLIDES.length - 1)
}
const fit = () => Math.min(innerWidth / W, innerHeight / H)

export default function Deck() {
  const [i, setI] = useState(startAt)
  const [b, setB] = useState(0)
  const [scale, setScale] = useState(fit)
  const [notes, setNotes] = useState(false)
  const [over, setOver] = useState(false)
  const [timer, setTimer] = useState({ at: -1, left: 0, run: false })
  const [dir, setDir] = useState('fwd')
  const s = SLIDES[i]

  const go = (n) => { setDir(n < i ? 'back' : 'fwd'); setI(Math.min(Math.max(n, 0), SLIDES.length - 1)); setB(0) }
  const next = () => (b < (s.builds || 0) ? setB(b + 1) : go(i + 1))
  const prev = () => (b > 0 ? setB(b - 1) : go(i - 1))
  const full = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.())
  const toggleTimer = () => s.type === 'activity' && setTimer((t) =>
    t.at === i ? { ...t, run: t.left > 0 && !t.run } : { at: i, left: minsOf(s.k) * 60, run: true })
  const resetTimer = () => s.type === 'activity' && setTimer({ at: i, left: minsOf(s.k) * 60, run: false })

  useEffect(() => { sessionStorage.setItem(KEY, i) }, [i])
  useEffect(() => {
    const on = () => setScale(fit())
    addEventListener('resize', on)
    return () => removeEventListener('resize', on)
  }, [])
  useEffect(() => {
    if (!timer.run) return
    const id = setInterval(() => setTimer((t) => (t.left <= 1 ? { ...t, left: 0, run: false } : { ...t, left: t.left - 1 })), 1000)
    return () => clearInterval(id)
  }, [timer.run])
  useEffect(() => {
    const on = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key.toLowerCase()
      const act = {
        arrowright: next, pagedown: next, ' ': next, arrowleft: prev, pageup: prev,
        f: full, n: () => setNotes((v) => !v), o: () => setOver((v) => !v), s: toggleTimer, r: resetTimer,
        escape: () => setOver(false), home: () => go(0), end: () => go(SLIDES.length - 1),
      }[k]
      if (act) { e.preventDefault(); act() }
    }
    addEventListener('keydown', on)
    return () => removeEventListener('keydown', on)
  })

  const tap = (e) => {
    if (e.target.closest('a, button')) return
    e.clientX > innerWidth / 2 ? next() : prev()
  }
  const nextSlide = SLIDES[i + 1]

  return (
    <div className="dk" data-dir={dir} style={{ '--accent': MOD[s.m]?.color }}>
      <div className="dk-progress" aria-hidden="true">
        {SLIDES.map((x, n) => <i key={n} className={n <= i ? 'on' : ''} style={{ '--c': MOD[x.m]?.color || 'var(--ink)' }} />)}
      </div>
      <div className="dk-viewport" onClick={tap}>
        <div className="dk-stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
          <Slide key={i} s={s} i={i} b={b} timer={timer.at === i ? timer : null} />
        </div>
      </div>

      {notes && (
        <aside className="dk-notes" aria-label="Speaker notes">
          {s.notes.map((t) => <p key={t}>{t}</p>)}
          <div className="dk-next">{nextSlide ? <>Next · {nextSlide.label}</> : 'Last slide'}</div>
        </aside>
      )}

      {over && (
        <div className="dk-overview" role="dialog" aria-label="All slides">
          <p className="dk-keys">{PLAN.keys}</p>
          <div className="dk-thumbs">
            {SLIDES.map((x, n) => (
              <button key={n} type="button" className={`dk-thumb ${n === i ? 'on' : ''}`} onClick={() => { go(n); setOver(false) }} aria-label={`${n + 1}. ${x.label}`}>
                <Slide s={x} i={n} b={x.builds || 0} />
              </button>
            ))}
          </div>
        </div>
      )}

      <nav className="dk-bar" aria-label="Deck controls">
        <button type="button" onClick={prev} aria-label="Previous slide">←</button>
        <span>{pad(i + 1)} / {pad(SLIDES.length)}</span>
        <button type="button" onClick={next} aria-label="Next slide">→</button>
        <button type="button" onClick={() => setNotes(!notes)} aria-pressed={notes} aria-label="Speaker notes">N</button>
        <button type="button" onClick={() => setOver(!over)} aria-pressed={over} aria-label="Overview">O</button>
        <button type="button" onClick={full} aria-label="Full screen">⤢</button>
        <a href="#" aria-label="Back to the site">⌂</a>
      </nav>
    </div>
  )
}
