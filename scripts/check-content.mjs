// Self-check for the copy file: the agenda must add up and every template must be fillable.
import assert from 'node:assert/strict'
import * as c from '../src/content.js'

const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }
let clock = 0
for (const r of c.AGENDA.rows) {
  assert.equal(toMin(r.time), clock, `agenda row at ${r.time} should start at minute ${clock}`)
  if (r.module) {
    const m = c.MODULES.find((x) => x.id === r.module)
    assert.ok(m, `unknown module ${r.module}`)
    assert.equal(m.mins, r.mins, `${m.id} minutes differ between MODULES and AGENDA`)
    assert.equal(m.start, r.time, `${m.id} start differs between MODULES and AGENDA`)
  }
  clock += r.mins
}
assert.equal(clock, 90, 'agenda must total 90 minutes')

const slots = (t) => [...t.matchAll(/\{(\w+)\}/g)].map((m) => m[1])
const ids = (fields, extra) => new Set([...fields.map((f) => f.id), ...extra])
for (const [name, tpl, ok] of [
  ['prompt builder', c.PROMPT.builder.template, ids(c.PROMPT.builder.fields, [])],
  ['poster builder', c.CREATE.posterBuilder.template, ids(c.CREATE.posterBuilder.fields, ['style', 'palette'])],
  ['app builder', c.BUILD.appBuilder.template, ids(c.BUILD.appBuilder.fields, ['what', 'features', 'vibe'])],
]) for (const s of slots(tpl)) assert.ok(ok.has(s), `${name}: no field for {${s}}`)

assert.equal(c.CHALLENGE.days.length, 7)
assert.ok(!JSON.stringify(c).includes('—'), 'house style: no em dashes in copy')
console.log('content ok')
