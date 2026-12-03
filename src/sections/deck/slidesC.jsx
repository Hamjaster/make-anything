// Deck layouts: ladder, agent loop, sort, tutor, activity + timer, challenge, close
import { useEffect, useId, useRef, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { EVENT, MODULES, BUILD, WISELY, CHALLENGE, FOOTER } from '../../content.js'
import { clock, minsOf, pad, siteUrl } from './shared.jsx'
import { Words } from './motion.jsx'
import '../../styles/deckC.css'

const LIGHT = { green: '#5ee07a', yellow: '#ffc23d', red: '#ff5d5d' }

// Kicker + headline, animated (the shared Head is static).
const Top = ({ k, title, sub, subAt }) => (
  <header className="dk-head dc-head">
    <div className="dk-k mo-fade" style={{ '--i': 0 }}>{k}</div>
    <Words as="h2" className="dk-h" text={title} from={1} />
    {sub && <p className="dk-sub mo-rise" style={{ '--i': subAt ?? title.split(' ').length + 1 }}>{sub}</p>}
  </header>
)

// Ladder: four steps rise from the floor, a marker climbs them and settles on the top one.
export function Ladder() {
  const l = BUILD.ladder
  return (
    <>
      <Top k={l.k} title={l.title} />
      <div className="dc-stairs">
        <ol>
          {l.levels.map((x, n) => (
            <li key={x.n} style={{ '--n': n }}>
              <i className="dc-riser" />
              <div className="dc-step">
                <span className="dk-num">Level {x.n}</span><h3>{x.t}</h3><p>{x.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="dc-climb" aria-hidden="true"><b /></div>
      </div>
    </>
  )
}

// Agent: the loop draws itself, a dot orbits it and lights each word as it passes; tools fly toward it.
export function Agent() {
  const a = BUILD.agent
  const t = a.title.split(' ').length
  return (
    <div className="dc-agent">
      <div>
        <Top k={a.k} title={a.title} sub={a.body} />
        <div className="dc-tools">{a.tools.map((x, n) => <span key={x} style={{ '--i': n }}>{x}</span>)}</div>
        <p className="dc-warn mo-fade" style={{ '--i': t + 8 }}>{a.warning}</p>
      </div>
      <div className="dc-loop" style={{ '--count': a.loop.length }}>
        <svg viewBox="0 0 600 600" aria-hidden="true">
          <circle className="dc-ring-bg" cx="300" cy="300" r="270" />
          <circle className="dc-ring" cx="300" cy="300" r="270" pathLength="1" />
        </svg>
        <div className="dc-orbit" aria-hidden="true"><b /></div>
        {a.loop.map((w, n) => (
          <span key={w} className="dc-word" style={{ '--n': n }}><i data-w={w}>{w}</i></span>
        ))}
      </div>
    </div>
  )
}

// Sort: dim traffic lights per scenario; on the build the right light of each row switches on, in turn.
export function Sort({ s, b }) {
  const w = WISELY.sort
  return (
    <>
      <Top k={w.k} title={w.title} sub={w.sub} />
      <ol className="dc-sort">
        {s.pick.map((n) => w.cards[n]).map((c, r) => (
          <li key={c.s} className="mo-rise" style={{ '--i': 7 + r, '--r': r, '--v': LIGHT[c.v] }}>
            <p className="dc-scn">{c.s}</p>
            <div className="dc-lights" aria-hidden="true">
              {Object.entries(LIGHT).map(([v, col]) => (
                <i key={v} style={{ '--l': col }}>{b > 0 && v === c.v && <b />}</i>
              ))}
            </div>
            {b > 0 && <p className="dc-why"><b>{w.labels[c.v]}</b> {c.why}</p>}
          </li>
        ))}
      </ol>
    </>
  )
}

// Tutor: two chats play side by side; answer mode ends dull, tutor mode ends bright.
export function Tutor() {
  const t = WISELY.tutor
  return (
    <>
      <Top k={t.k} title={t.title} />
      <div className="dc-tutor">
        {t.compare.map((c, n) => (
          <div key={c.mode} className={`dc-chat ${n ? 'is-tutor' : 'is-answer'}`} style={{ '--t': `${n * 180}ms` }}>
            <span className="dk-mini">{c.mode}</span>
            <p className="dc-bubble">“{c.you}”</p>
            <div className="dc-reply">
              <span className="dc-typing" aria-hidden="true"><i /><i /><i /></span>
              <p className="dc-result">{c.result}</p>
            </div>
            {n > 0 && <i className="dc-underline" aria-hidden="true" />}
          </div>
        ))}
      </div>
      <p className="dc-tprompt">{t.prompt}</p>
    </>
  )
}

// Activity: steps cascade in; the timer is a thin ring that drains clockwise.
export function Activity({ s, timer }) {
  const total = minsOf(s.k) * 60
  const left = timer?.left ?? total
  const done = !!timer && left === 0
  const late = !!timer?.run && left <= 30
  const state = done ? 'done' : late ? 'late' : timer?.run ? 'run' : timer ? 'paused' : 'idle'
  const hint = { idle: 'S to start', run: 'S pause · R reset', late: 'S pause · R reset', paused: 'S resume · R reset', done: 'R reset' }[state]
  const steps = s.steps.map((x) => (typeof x === 'string' ? { t: x } : x))
  const from = s.title.split(' ').length + 2
  return (
    <div className="dc-activity">
      <div>
        <div className="dk-k mo-fade" style={{ '--i': 0 }}>{s.k}</div>
        <Words as="h2" className="dc-atitle" text={s.title} from={1} />
        <ol className={`dc-asteps ${steps.length > 5 ? 'tight' : ''}`}>
          {steps.map((st, n) => (
            <li key={st.t} className="mo-left" style={{ '--i': from + n }}>
              <span className="dc-n">{pad(n + 1)}</span>
              <div><span>{st.t}</span>{st.m && <em>{st.m}</em>}{st.d && <small>{st.d}</small>}</div>
            </li>
          ))}
        </ol>
        {s.note && <p className="dc-anote mo-fade" style={{ '--i': from + steps.length }}>{s.note}</p>}
      </div>
      <div className={`dc-timer is-${state}`}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle className="dc-track" cx="50" cy="50" r="47" />
          <circle className="dc-arc" cx="50" cy="50" r="47" pathLength="100" style={{ strokeDashoffset: -(1 - left / total) * 100 }} />
          {late && <circle key={left} className="dc-beat" cx="50" cy="50" r="47" />}
        </svg>
        <span key={late ? left : 'c'} className="dc-clock">{clock(left)}</span>
        <span className="dc-hint">{hint}</span>
      </div>
    </div>
  )
}

// Challenge: seven days dealt like calendar tiles, numbers rolling in, one line ties the week.
export function Challenge() {
  const [a, em, z] = CHALLENGE.title
  const words = [...a.trim().split(' ').map((w) => [w]), [em, true], ...z.trim().split(' ').map((w) => [w])]
  return (
    <>
      <header className="dk-head dc-head">
        <div className="dk-k mo-fade" style={{ '--i': 0 }}>{CHALLENGE.eyebrow}</div>
        <h2 className="dk-h mo-words" aria-label={CHALLENGE.title.join('')}>
          {words.map(([w, isEm], n) => (
            <span key={n} className="mo-word" aria-hidden="true">
              <span style={{ '--i': n + 1 }}>{isEm ? <em>{w}</em> : w}</span>{' '}
            </span>
          ))}
        </h2>
      </header>
      <div className="dc-week">
        <i className="dc-weekline" aria-hidden="true" />
        <ol>
          {CHALLENGE.days.map((d, n) => (
            <li key={d} style={{ '--n': n, '--c': MODULES[n % MODULES.length].color }}>
              <b className="dc-dot" aria-hidden="true" />
              <div className="dc-tile">
                <span className="dk-num">Day</span>
                <span className="dc-daynum" aria-label={n + 1}>
                  <span style={{ '--k': n + 1 }} aria-hidden="true">
                    {Array.from({ length: n + 2 }, (_, k) => <i key={k}>{k}</i>)}
                  </span>
                </span>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}

// Close: outlined words draw, the last word slams in, the QR is scanned into view, aurora behind.
export function Close() {
  const [first, last] = FOOTER.big
  const ref = useRef(null)
  const mask = "dc-m" + useId().replace(/[^a-z0-9]/gi, "")
  const [box, setBox] = useState(null)
  useEffect(() => {
    let live = true
    const fit = () => { if (!live || !ref.current) return; const r = ref.current.getBBox(); setBox(`${r.x - 4} ${r.y - 4} ${r.width + 8} ${r.height + 8}`) }
    fit()
    document.fonts?.ready.then(fit)
    return () => { live = false }
  }, [])
  const qrs = [[siteUrl(), FOOTER.keep.k], ...(EVENT.formUrl ? [[EVENT.formUrl, FOOTER.form.title]] : [])]
  return (
    <div className="dc-close">
      <div className="dc-aurora" aria-hidden="true">
        {MODULES.map((m, n) => <i key={m.id} style={{ '--c': m.color, '--n': n }} />)}
      </div>
      <h2 className="dc-big" aria-label={FOOTER.big.join(' ')}>
        <svg className="dc-outline" viewBox={box || '0 0 1200 220'} aria-hidden="true">
          {/* the mask hides the inner half of the stroke, so overlapping glyph contours never show */}
          <mask id={mask} maskUnits="userSpaceOnUse" x="-100" y="-100" width="4000" height="1000">
            <rect x="-100" y="-100" width="4000" height="1000" fill="#fff" />
            <text x="0" y="0" fill="#000">{first}</text>
          </mask>
          <text ref={ref} x="0" y="0" mask={`url(#${mask})`}>{first}</text>
        </svg>
        <span className="dc-slam" aria-hidden="true">{last}</span>
      </h2>
      <div className="dc-qrs">
        {qrs.map(([url, cap], n) => (
          <figure key={url} style={{ '--q': n }}>
            <div className="dc-qrwrap">
              <div className="dc-qr"><QRCodeSVG value={url} size={260} marginSize={2} /></div>
              <i className="dc-scan" />
            </div>
            <figcaption>{cap}</figcaption>
          </figure>
        ))}
      </div>
      <div className="dc-hash">{EVENT.hashtag}</div>
    </div>
  )
}
