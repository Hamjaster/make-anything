// Motion primitives for the deck. CSS does the animating; these only split text and set stagger indexes.
import { useEffect, useState } from 'react'

// Headline that rises word by word from behind a mask. `from` offsets the stagger so it can follow other elements.
export function Words({ text, from = 0, as: Tag = 'span', className = '' }) {
  return (
    <Tag className={`mo-words ${className}`} aria-label={text}>
      {text.split(' ').map((w, n) => (
        <span key={n} className="mo-word" aria-hidden="true"><span style={{ '--i': from + n }}>{w}</span>{' '}</span>
      ))}
    </Tag>
  )
}

// Counts from 0 to `to` once, on mount. Slides remount on every visit, so it replays each time.
export function Count({ to, ms = 900, pad = 0 }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setV(to)
    let raf; const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min((t - t0) / ms, 1)
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, ms])
  return String(v).padStart(pad, '0')
}
