import { AGENDA, MODULES } from '../content.js'
import { Reveal } from '../ui.jsx'
import '../styles/shell.css'

const NEUTRAL = '#8b8b96'

export default function Agenda() {
  const rows = AGENDA.rows.map((r) => {
    const m = MODULES.find((x) => x.id === r.module)
    return { ...r, m, c: m ? m.color : NEUTRAL, title: m ? m.title : r.title }
  })
  const [lead, ...rest] = AGENDA.title.split(', ')
  return (
    <section id="agenda" className="ag-sec">
      <div className="wrap">
        <Reveal className="ag-head">
          <div className="eyebrow">{AGENDA.eyebrow}</div>
          <h2 className="ag-title">{rest.length ? <>{lead}, <span className="serif">{rest.join(', ')}</span></> : lead}</h2>
          <a className="ghost-btn small" href="#plan">Facilitator run-of-show ↗</a>
        </Reveal>
        <Reveal className="ag-line" aria-hidden="true">
          {rows.map((r) => (
            <div key={r.time} className="ag-seg" style={{ flexGrow: r.mins, '--c': r.c }}>
              <span className="ag-seg-t mono">{r.time}</span>
              <span className="ag-bar" />
            </div>
          ))}
        </Reveal>
        <ol className="ag-list">
          {rows.map((r) => {
            const inner = (
              <>
                <span className="ag-time mono">{r.time}</span>
                <span className="ag-main">
                  <span className="ag-name">{r.m && <span className="ag-n mono">{r.m.n}</span>}{r.title}</span>
                  <span className="ag-act">{r.activity}</span>
                </span>
                <span className="ag-mins mono">{r.mins} min</span>
              </>
            )
            return (
              <li key={r.time} style={{ '--c': r.c }}>
                {r.m ? <a className="ag-row ag-link" href={'#' + r.m.id}>{inner}</a> : <div className="ag-row">{inner}</div>}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
