import { useState } from 'react'
import { MODULES, PROMPT } from '../content.js'
import { Module, Reveal, SubHead, Statement, FlipCard, Field, Activity, CopyButton, useLocal, fill, withFallback } from '../ui.jsx'
import '../styles/prompt.css'

function Craft({ data }) {
  const [sel, setSel] = useState(0)
  return (
    <div>
      <Reveal className="pr-craft-head">
        <div className="sub-k">{data.k}</div>
        <h3 className="pr-craft-title" aria-label={data.title}>
          {[...data.title].map((c, i) => <span key={i} className={c === '.' ? 'dot' : ''} aria-hidden="true">{c}</span>)}
        </h3>
        <p className="muted">{data.sub}</p>
      </Reveal>
      <Reveal className="pr-craft">
        <ul className="pr-rows">
          {data.parts.map((p, i) => (
            <li key={p.l}>
              <button type="button" className={`pr-row ${i === sel ? 'on' : ''}`} aria-pressed={i === sel}
                onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)}>
                <span className="pr-row-l">{p.l}</span>
                <span className="pr-row-t">{p.t}</span>
                <span className="pr-row-d">{p.d}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="pr-preview">
          <div className="sub-k">Prompt preview</div>
          <div className="pr-preview-body">
            {data.parts.map((p, i) => (
              <p key={p.l} className={i === sel ? 'on' : ''}>
                <span className="pr-tag mono">{p.t}</span>{p.ex}
              </p>
            ))}
          </div>
          <p className="pr-by">{data.by}</p>
        </div>
      </Reveal>
    </div>
  )
}

function Builder({ data }) {
  const [values, setValues] = useLocal('prompt-builder', {})
  const text = fill(data.template, withFallback(data.fields, values))
  // Same template, split so typed slots and placeholder slots can look different.
  const parts = data.template.split(/\{(\w+)\}/)
  const ph = Object.fromEntries(data.fields.map((f) => [f.id, f.ph]))
  return (
    <div>
      <SubHead k={data.k} title={data.title} sub={data.sub} />
      <Reveal className="pr-builder">
        <div className="pr-fields">
          {data.fields.map((f) => (
            <Field key={f.id} label={f.label} placeholder={f.ph} multiline value={values[f.id]}
              onChange={(v) => setValues((o) => ({ ...o, [f.id]: v }))} />
          ))}
        </div>
        <div className="prompt-out pr-out">
          <div className="prompt-out-head"><span className="sub-k">Your prompt</span><CopyButton text={text} label={data.copy} /></div>
          <pre>
            {parts.map((s, i) => {
              if (i % 2 === 0) return s
              const typed = (values[s] || '').trim()
              return <mark key={i} className={typed ? 'filled' : ''}>{typed || ph[s]}</mark>
            })}
          </pre>
          <div className="prompt-out-foot">
            {data.open.map((o) => <a key={o.url} className="ghost-btn small" href={o.url} target="_blank" rel="noreferrer">{o.label}</a>)}
          </div>
        </div>
      </Reveal>
    </div>
  )
}

export default function ModulePrompt() {
  const p = PROMPT
  return (
    <Module module={MODULES.find((m) => m.id === 'prompt')}>
      <div>
        <Statement lines={p.statement} />
        <Reveal as="p" className="pr-intern">{p.intern}</Reveal>
      </div>

      <Craft data={p.craft} />

      <div>
        <SubHead k={p.flips.k} title={p.flips.title} sub={p.flips.hint} />
        <div className="flips pr-flips">
          {p.flips.cards.map((c) => <FlipCard key={c.before} {...c} beforeLabel="Lazy prompt" afterLabel="CRAFT prompt" />)}
        </div>
      </div>

      <Builder data={p.builder} />

      <div>
        <SubHead k={p.followups.k} title={p.followups.title} sub={p.followups.sub} />
        <ol className="pr-follow">
          {p.followups.items.map((t, i) => (
            <Reveal as="li" key={t} delay={i * 60}>
              <span className="pr-follow-n mono">{String(i + 1).padStart(2, '0')}</span>
              <span className="pr-follow-t">{t}</span>
              <CopyButton text={t} />
            </Reveal>
          ))}
        </ol>
      </div>

      <div>
        <SubHead k={p.moves.k} title={p.moves.title} />
        <div className="grid c4 pr-moves">
          {p.moves.items.map((m, i) => (
            <Reveal key={m.t} className="card pr-move" delay={i * 80}>
              <span className="pr-move-n">{i + 1}</span>
              <h4>{m.t}</h4>
              <p>{m.d}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <Activity {...p.activity} />
    </Module>
  )
}
