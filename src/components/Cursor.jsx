import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const INTERACTIVE = 'a, button, [role="button"], label, select, summary, [data-cursor]'
const TEXT = 'input, textarea, [contenteditable="true"]'

function canUseCustomCursor() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

/**
 * Desktop-only cursor: a precise dot (no lag, so pointing stays accurate)
 * plus a soft ring that trails and expands over interactive elements.
 * Disabled on touch devices and when reduced motion is preferred.
 */
export default function Cursor() {
  const reduce = useReducedMotion()
  const [enabled] = useState(canUseCustomCursor)
  const [state, setState] = useState({ visible: false, hover: false, text: false, down: false })

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 })

  const active = enabled && !reduce

  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      setState((s) => (s.visible ? s : { ...s, visible: true }))
    }
    const over = (e) => {
      const t = e.target instanceof Element ? e.target : null
      const text = !!t?.closest(TEXT)
      const hover = !text && !!t?.closest(INTERACTIVE)
      setState((s) => (s.hover === hover && s.text === text ? s : { ...s, hover, text }))
    }
    const leave = () => setState((s) => ({ ...s, visible: false }))
    const down = () => setState((s) => ({ ...s, down: true }))
    const up = () => setState((s) => ({ ...s, down: false }))

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over, { passive: true })
    root.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      root.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [active, x, y])

  if (!active) return null

  const ringScale = state.text ? 0 : state.hover ? (state.down ? 1.4 : 1.75) : state.down ? 0.8 : 1
  const show = state.visible ? 1 : 0

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] mix-blend-difference">
      <motion.span
        className="absolute top-0 left-0 -mt-[3px] -ml-[3px] size-1.5 rounded-full bg-cream"
        style={{ x, y }}
        animate={{ opacity: state.text ? 0 : show, scale: state.hover ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className="absolute top-0 left-0 -mt-4 -ml-4 size-8 rounded-full border border-cream/60"
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: show * (state.hover ? 1 : 0.5),
          scale: ringScale,
          backgroundColor: state.hover ? 'rgba(237,231,220,1)' : 'rgba(237,231,220,0)',
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}
