import { useState } from 'react'
import { WISELY, MODULES } from '../content.js'
import { Module, Statement, SubHead, Reveal, Activity, PromptOut, CopyButton, useLocal } from '../ui.jsx'
import '../styles/wisely.css'

const LIGHTS = ['green', 'yellow', 'red']

function Sort() {
  const s = WISELY.sort
  const [votes, setVotes] = useLocal('wisely-votes', {})
  const matched = s.cards.filter((c, i) => votes[i] === c.v).length
  return (
    <div>
      <SubHead k={s.k} title={s.title} sub={s.sub} />
      <div className="ws-score">
        <span><b>{matched}</b> of {s.cards.length} matched</span>
        {Object.keys(votes).length > 0 && <button type="button" className="copy-btn" onClick={() => setVotes({})}>Reset</button>}
      </div>
      <div className="ws-cards">
        {s.cards.map((c, i) => {
          const mine = votes[i]
          return (
            <Reveal key={c.s} delay={(i % 2) * 80} className={`ws-card ${mine ? `done ws-${c.v}` : ''}`}>
              <p className="ws-s">{c.s}</p>
              <div className="ws-votes" role="group" aria-label="Your vote">
                {LIGHTS.map((l) => (
                  <button key={l} type="button" className={`ws-vote ws-${l} ${mine === l ? 'on' : ''}`} aria-pressed={mine === l}
                    onClick={() => setVotes({ ...votes, [i]: l })}>
                    <i aria-hidden="true" />{s.labels[l]}
                  </button>
                ))}
              </div>
              {mine && (
                <div className="ws-verdict" aria-live="polite">
                  <div className="ws-verdict-k"><i aria-hidden="true" />{s.labels[c.v]}<span>{mine === c.v ? 'You matched' : `You said: ${s.labels[mine]}`}</span></div>
                  <p>{c.why}</p>
                </div>
              )}
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}

function Tutor() {
  const t = WISELY.tutor
  const [i, setI] = useState(1)
  const c = t.compare[i]
  return (
    <div>
      <SubHead k={t.k} title={t.title} sub={t.sub} />
      <Reveal className={`ws-tutor card ${i ? 'tutor' : 'answer'}`}>
        <div className="ws-seg" role="group" aria-label={t.k}>
          {t.compare.map((m, j) => (
            <button key={m.mode} type="button" className={j === i ? 'on' : ''} aria-pressed={j === i} onClick={() => setI(j)}>{m.mode}</button>
          ))}
        </div>
        <div className="ws-chat" key={i}>
          <div className="ws-bubble">{c.you}</div>
          <div className="ws-typing" aria-hidden="true"><i /><i /><i /></div>
          <p className="ws-result">{c.result}</p>
        </div>
      </Reveal>
      <Reveal className="ws-tutor-prompt"><PromptOut k="Tutor mode prompt" text={t.prompt} /></Reveal>
    </div>
  )
}

function Pledge() {
  const p = WISELY.pledge
  const [picked, setPicked] = useLocal('wisely-pledge', [])
  const full = picked.length >= p.max
  const toggle = (o) => setPicked((cur) => cur.includes(o) ? cur.filter((x) => x !== o) : cur.length < p.max ? [...cur, o] : cur)
  const list = picked.map((o, i) => `${i + 1}. ${o}`).join('\n')
  return (
    <Activity k={p.k} title={p.title}>
      <p className="muted">{p.sub}</p>
      <div className="ws-pills">
        {p.options.map((o) => {
          const on = picked.includes(o)
          return (
            <button key={o} type="button" className={`ws-pill ${on ? 'on' : ''}`} aria-pressed={on} aria-disabled={!on && full} onClick={() => toggle(o)}>{o}</button>
          )
        })}
      </div>
      <p className="ws-count mono" aria-live="polite">{picked.length} of {p.max} picked</p>
      {full && (
        <div className="ws-myrules">
          <div className="ws-myrules-head"><span className="sub-k">My AI rules</span><CopyButton text={list} /></div>
          <ol>{picked.map((o) => <li key={o}>{o}</li>)}</ol>
        </div>
      )}
    </Activity>
  )
}

export default function ModuleWisely() {
  const { rules, skills } = WISELY
  return (
    <Module module={MODULES.find((m) => m.id === 'wisely')}>
      <Statement lines={WISELY.statement} />
      <Sort />
      <div>
        <SubHead k={rules.k} title={rules.title} />
        <div className="ws-rules">
          {rules.items.map((r, i) => (
            <Reveal key={r.t} delay={i * 70} className="ws-rule">
              <span className="ws-rule-n">{i + 1}</span>
              <h4>{r.t}</h4>
              <p>{r.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <Tutor />
      <div>
        <SubHead k={skills.k} title={skills.title} />
        <ol className="ws-skills">
          {skills.items.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 80}>
              <span className="ws-skill-n">0{i + 1}</span>
              <b>{s.t}</b>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
      <Pledge />
    </Module>
  )
}
