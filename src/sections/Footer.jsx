import { QRCodeSVG } from 'qrcode.react'
import { EVENT, FOOTER } from '../content.js'
import { Reveal } from '../ui.jsx'
import '../styles/shell.css'

function QrCard({ value, k, children }) {
  return (
    <Reveal className="foot-card">
      <span className="foot-qr"><QRCodeSVG value={value} size={148} bgColor="#ffffff" fgColor="#07070b" /></span>
      <span className="foot-card-txt"><span className="eyebrow">{k}</span>{children}</span>
    </Reveal>
  )
}

const Letters = ({ text, className }) => (
  <span className={className}>{[...text].map((ch, i) => <span key={i}>{ch === ' ' ? '\u00a0' : ch}</span>)}</span>
)

export default function Footer() {
  const site = EVENT.siteUrl || location.origin + location.pathname
  const { host } = EVENT
  const [first, last] = FOOTER.big
  return (
    <footer className="foot">
      <div className="foot-aurora" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="wrap foot-inner">
        <div className="foot-grid">
          <div className="foot-cards">
            <QrCard value={site} k={FOOTER.keep.k}><span className="foot-body">{FOOTER.keep.body}</span></QrCard>
            {EVENT.formUrl && (
              <QrCard value={EVENT.formUrl} k={FOOTER.form.k}>
                <a className="foot-name" href={EVENT.formUrl} target="_blank" rel="noopener noreferrer">{FOOTER.form.title}</a>
                <span className="foot-body">{FOOTER.form.body}</span>
              </QrCard>
            )}
            {host.name && (
              <QrCard value={host.linkedin || site} k={FOOTER.hostK}>
                <span className="foot-name">{host.name}</span>
                {host.role && <span className="foot-body">{host.role}</span>}
                {host.linkedin && <a className="foot-body" href={host.linkedin} target="_blank" rel="noopener noreferrer">{host.linkedin.replace(/^https?:\/\/(www\.)?/, '')} ↗</a>}
              </QrCard>
            )}
          </div>
          <Reveal>
            <div className="eyebrow foot-k">{FOOTER.linksK}</div>
            <ul className="foot-links">
              {FOOTER.links.map((l) => {
                const ext = !l.url.startsWith('#')
                return (
                  <li key={l.url}>
                    <a href={l.url} {...(ext && { target: '_blank', rel: 'noopener noreferrer' })}>
                      {l.t}<span aria-hidden="true">{ext ? '↗' : '→'}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
        <p className="foot-big">
          <span className="foot-sr">{FOOTER.big.join(' ')}</span>
          <span aria-hidden="true" className="foot-big-in"><Letters text={first} className="foot-thin" /> <Letters text={last} className="foot-heavy" /></span>
        </p>
        <div className="foot-meta mono">
          <span>
            {host.name && <>Hosted by {host.linkedin ? <a href={host.linkedin} target="_blank" rel="noopener noreferrer">{host.name}</a> : host.name} · </>}
            {EVENT.org} · {EVENT.hashtag}
          </span>
          <span>{FOOTER.credit}</span>
        </div>
      </div>
    </footer>
  )
}
