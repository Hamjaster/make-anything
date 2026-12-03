// Deck layouts: what AI is, Jev, voice and music players, then-vs-now video, real-or-AI game, model vs harness, builders, stats
import { useEffect, useRef, useState } from 'react'
import { WHAT_AI, JEV, URDU, SPAGHETTI, GUESS, HARNESS, BUILDERS, WRONG } from '../../deckExtra.js'
import { Words, Count } from './motion.jsx'
import '../../styles/deckD.css'

const Stub = ({ t }) => <h2 className="dk-h">{t}</h2>
export const Nest = () => <Stub t={WHAT_AI.title} />
export const Jev = () => <Stub t={JEV.title} />
export const Tracks = ({ s }) => <Stub t={s.data.title} />
export const Urdu = () => <Stub t={URDU.title} />
export const Compare = () => <Stub t={SPAGHETTI.title} />
export const Guess = () => <Stub t={GUESS.title} />
export const Harness = () => <Stub t={HARNESS.title} />
export const Stories = () => <Stub t={BUILDERS.title} />
export const Stats = () => <Stub t={WRONG.line} />
