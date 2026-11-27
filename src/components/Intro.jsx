import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { EASE } from '../site.js'

const WORD = 'WEBATELIER'

/**
 * Opening sequence: wordmark letters rise in, a hairline draws beneath,
 * then the panel lifts away to reveal the hero. Shown once per session.
 * Click or any key skips it.
 */
export default function Intro({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1900)
    const skip = () => onDone()
    window.addEventListener('keydown', skip)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', skip)
      document.documentElement.style.overflow = ''
    }
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
      onClick={onDone}
      aria-hidden="true"
    >
      <motion.div
        className="flex flex-col items-center"
        exit={{ opacity: 0, y: -24 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="flex overflow-hidden pl-[0.42em] font-serif text-2xl tracking-[0.42em] text-cream sm:text-3xl md:text-4xl">
          {WORD.split('').map((letter, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.045, ease: EASE }}
            >
              {letter}
            </motion.span>
          ))}
        </div>
        <motion.span
          className="mt-6 block h-px w-full origin-center bg-stone/70"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.65, 0, 0.35, 1] }}
        />
        <motion.span
          className="eyebrow mt-5 text-[0.625rem]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.05 }}
        >
          Digital Studio
        </motion.span>
      </motion.div>
    </motion.div>
  )
}
