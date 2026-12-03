import { useEffect, useState } from 'react'
import { EVENT, MODULES } from '../content.js'
import '../styles/shell.css'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(scrollY > 40)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  const links = [...MODULES.map((m) => ({ href: '#' + m.id, label: m.nav, c: m.color })), { href: '#challenge', label: '7-day', c: 'var(--ink)' }]
  return (
    <nav className={`nav-bar ${scrolled ? 'nav-scrolled' : ''}`} aria-label="Sections">
      <a className="nav-logo" href="#top">
        <i className="nav-dot" aria-hidden="true" />
        {EVENT.logo[0]} <b>/</b> {EVENT.logo[1]}
      </a>
      <div className="nav-links">
        {links.map((l) => (
          <a key={l.href} href={l.href} style={{ '--c': l.c }} aria-label={l.label}>
            <i aria-hidden="true" /><span>{l.label}</span>
          </a>
        ))}
      </div>
      <a className="nav-cta" href="#deck">Deck ↗</a>
    </nav>
  )
}
