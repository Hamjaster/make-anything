import { lazy, Suspense, useEffect, useState } from 'react'

// Lazy so `?only=<key>` can preview one section while others are still being written.
const S = {
  nav: lazy(() => import('./sections/Nav.jsx')),
  hero: lazy(() => import('./sections/Hero.jsx')),
  hook: lazy(() => import('./sections/Hook.jsx')),
  agenda: lazy(() => import('./sections/Agenda.jsx')),
  works: lazy(() => import('./sections/ModuleWorks.jsx')),
  prompt: lazy(() => import('./sections/ModulePrompt.jsx')),
  create: lazy(() => import('./sections/ModuleCreate.jsx')),
  build: lazy(() => import('./sections/ModuleBuild.jsx')),
  wisely: lazy(() => import('./sections/ModuleWisely.jsx')),
  challenge: lazy(() => import('./sections/Challenge.jsx')),
  footer: lazy(() => import('./sections/Footer.jsx')),
}
const Deck = lazy(() => import('./sections/Deck.jsx'))
const Plan = lazy(() => import('./sections/Plan.jsx'))

const routeOf = () => (location.hash === '#deck' ? 'deck' : location.hash === '#plan' ? 'plan' : 'site')

export default function App() {
  const [route, setRoute] = useState(routeOf)
  useEffect(() => {
    const on = () => setRoute(routeOf())
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  useEffect(() => {
    if (route !== 'site') return scrollTo(0, 0)
    // lazy sections mount after the browser's own anchor jump, so repeat it
    const id = location.hash.slice(1)
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 300)
  }, [route])

  const only = new URLSearchParams(location.search).get('only')
  const keys = only ? only.split(',').filter((k) => S[k]) : Object.keys(S)

  return (
    <Suspense fallback={<div className="route-loading" />}>
      {route === 'deck' ? <Deck /> : route === 'plan' ? <Plan /> : (
        <div className="site">
          {keys.map((k) => {
            const C = S[k]
            return <Suspense key={k} fallback={null}><C /></Suspense>
          })}
        </div>
      )}
    </Suspense>
  )
}
