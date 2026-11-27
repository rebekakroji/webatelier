import { createContext, useContext } from 'react'

export const INTRO_KEY = 'webatelier:intro-seen'

export function hasSeenIntro() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
    return window.sessionStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return true
  }
}

export function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_KEY, '1')
  } catch {
    /* storage unavailable: intro may replay on reload */
  }
}

// `ready` becomes true once the intro starts revealing the page.
export const IntroContext = createContext({ ready: true })
export const useIntro = () => useContext(IntroContext)
