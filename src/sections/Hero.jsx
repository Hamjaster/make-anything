import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { EVENT, HERO, MODULES } from '../content.js'
import '../styles/shell.css'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Rotating word in a white box that eases to the width of the current word.
function Rotator({ words }) {
  const [[i, prev], setPair] = useState([0, null])
  const [w, setW] = useState()
  const ref = useRef(null)
  useEffect(() => {
    if (reduced()) return
    const t = setInterval(() => setPair(([c]) => [(c + 1) % words.length, c]), 2400)
    return () => clearInterval(t)
  }, [words.length])
  useLayoutEffect(() => setW(ref.current.offsetWidth), [i])
  useEffect(() => {
    const on = () => ref.current && setW(ref.current.offsetWidth)
    document.fonts?.ready.then(on)
    addEventListener('resize', on)
    return () => removeEventListener('resize', on)
  }, [])
  return (
    <span className="hero-box" style={{ width: w }}>
      {prev !== null && <span key={'o' + prev + i} className="hero-word hero-out" aria-hidden="true">{words[prev]}</span>}
      <span key={i} ref={ref} className="hero-word hero-in">{words[i]}</span>
    </span>
  )
}

function Band({ items, outline, dir }) {
  const run = items.map((t, k) => <span key={k}>{t}<i aria-hidden="true">✦</i></span>)
  return (
    <div className={`hero-band ${outline ? 'hero-band-outline' : ''} ${dir}`} aria-hidden="true">
      <div className="hero-track">{run}{run}</div>
    </div>
  )
}

export default function Hero() {
  const { host } = EVENT
  return (
    <>
      <header id="top" className="hero-wrap">
        <div className="hero-aurora" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="hero-inner wrap">
          <span className="hero-pill"><i aria-hidden="true" />{EVENT.org} · {EVENT.length}</span>
          <h1 className="hero-title">{HERO.title}</h1>
          <p className="hero-rot"><span className="serif">{HERO.rotatePrefix}</span> <Rotator words={HERO.rotate} /></p>
          <p className="hero-sub">{HERO.sub}</p>
          <div className="hero-ctas">
            <a className="hero-cta hero-cta-main" href="#deck">{HERO.ctaDeck}</a>
            <a className="hero-cta" href="#challenge">{HERO.ctaChallenge}</a>
            {host.name && (
              <span className="hero-host">Hosted by{' '}
                {host.linkedin ? <a href={host.linkedin} target="_blank" rel="noopener noreferrer">{host.name}</a> : <b>{host.name}</b>}
              </span>
            )}
          </div>
          <ul className="hero-mods">
            {MODULES.map((m) => (
              <li key={m.id}><a href={'#' + m.id} style={{ '--c': m.color }}><span className="mono">{m.n}</span>{m.title}</a></li>
            ))}
          </ul>
        </div>
        <a className="hero-scroll mono" href="#hook">Scroll<span aria-hidden="true" /></a>
      </header>
      <div className="hero-bands">
        <Band items={HERO.marquee} dir="hero-left" />
        <Band items={Array(6).fill(EVENT.name)} outline dir="hero-right" />
      </div>
    </>
  )
}
