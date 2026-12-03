import { MODULES, WORKS } from '../content.js'
import { Module, Reveal, SubHead, FlipCard } from '../ui.jsx'
import '../styles/works.css'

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

    </Module>
  )
}
