// Facilitator run-of-show: timings, the spoken script per module, and the prep checklist. Prints clean.
import { EVENT, MODULES, AGENDA, PLAN, WORKS, PROMPT, CREATE, BUILD, WISELY } from '../content.js'
import { useLocal } from '../ui.jsx'
import '../styles/plan.css'

const MOD = Object.fromEntries(MODULES.map((m) => [m.id, m]))
const TALK = { works: WORKS.talk, prompt: PROMPT.talk, create: CREATE.talk, build: BUILD.talk, wisely: WISELY.talk }
const total = AGENDA.rows.reduce((a, r) => a + r.mins, 0)

export default function Plan() {
  const [ticks, setTicks] = useLocal('plan-before', [])
  const toggle = (n) => setTicks(ticks.includes(n) ? ticks.filter((x) => x !== n) : [...ticks, n])

  return (
    <main className="pl">
      <header className="pl-top">
        <a className="pl-back" href="#">← Site</a>
        <div className="pl-titles">
          <div className="pl-meta">Facilitator run-of-show · {EVENT.length}{EVENT.host.name && ` · ${EVENT.host.name}`}</div>
          <h1>{EVENT.name}</h1>
          <p>{EVENT.tagline}</p>
        </div>
        <a className="pl-deck" href="#deck">Open deck</a>
      </header>

      <div className="pl-bar" aria-hidden="true">
        {AGENDA.rows.map((r) => (
          <div key={r.time} style={{ flex: r.mins / total, '--c': MOD[r.module]?.color || 'var(--faint)' }}>
            <i /><span>{r.time}</span>
          </div>
        ))}
      </div>

      {AGENDA.rows.map((r) => {
        const m = MOD[r.module]
        return (
          <section key={r.time} className="pl-row" style={{ '--c': m?.color || 'var(--muted)' }}>
            <div className="pl-when">
              <div className="pl-time">{r.time}</div>
              <div className="pl-mins">{r.mins} min</div>
            </div>
            <div className="pl-what">
              <h2>{m && <span className="pl-n">{m.n}</span>}{m ? m.title : r.title}</h2>
              <p className="pl-detail">{r.detail}</p>
              <div className="pl-cards">
                <div><span className="pl-k">Activity</span><p>{r.activity}</p></div>
                <div><span className="pl-k">They leave with</span><p>{r.leave}</p></div>
              </div>
              {m && (
                <div className="pl-say">
                  <span className="pl-k">Say it like this</span>
                  <ol>{TALK[m.id].map((t) => <li key={t}>{t}</li>)}</ol>
                </div>
              )}
            </div>
          </section>
        )
      })}

      <section className="pl-extra">
        <h3>Before the day</h3>
        <ul className="pl-check">
          {PLAN.before.map((t, n) => (
            <li key={t}>
              <label>
                <input type="checkbox" checked={ticks.includes(n)} onChange={() => toggle(n)} />
                <span>{t}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>
      <section className="pl-extra">
        <h3>If you run long</h3>
        <p>{PLAN.cuts}</p>
      </section>
      <section className="pl-extra">
        <h3>Deck keys</h3>
        <p className="pl-keys">{PLAN.keys}</p>
      </section>
    </main>
  )
}
