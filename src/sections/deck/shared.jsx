// Helpers and the slide header shared by every deck layout file.
import { EVENT, MODULES, AGENDA, WORKS, PROMPT, CREATE, BUILD, WISELY } from '../../content.js'

export const W = 1920
export const H = 1080
export const MOD = Object.fromEntries(MODULES.map((m) => [m.id, m]))
export const TALK = { works: WORKS.talk, prompt: PROMPT.talk, create: CREATE.talk, build: BUILD.talk, wisely: WISELY.talk }
export const rowOf = (id) => AGENDA.rows.find((r) => r.module === id)
export const hookRow = AGENDA.rows[0]
export const closeRow = AGENDA.rows[AGENDA.rows.length - 1]
export const minsOf = (k) => +(k.match(/(\d+)\s*min/)?.[1] || 5)
export const sentences = (t) => t.match(/[^.!?]+[.!?]+/g)?.map((x) => x.trim()) || [t]
export const pad = (n) => String(n).padStart(2, '0')
export const clock = (s) => `${Math.floor(s / 60)}:${pad(s % 60)}`
export const siteUrl = () => EVENT.siteUrl || location.origin + location.pathname

export const Head = ({ k, title, sub }) => (
  <header className="dk-head">
    {k && <div className="dk-k">{k}</div>}
    <h2 className="dk-h">{title}</h2>
    {sub && <p className="dk-sub">{sub}</p>}
  </header>
)
