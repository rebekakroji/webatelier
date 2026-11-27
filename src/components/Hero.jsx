import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import Magnetic from './Magnetic.jsx'
import { EASE } from '../site.js'
import { useIntro } from '../intro.js'

const HEADLINE = [
  { text: 'We' },
  { text: 'create' },
  { text: 'digital' },
  { text: 'experiences' },
  { text: 'that' },
  { text: 'make' },
  { text: 'brands' },
  { text: 'stand', italic: true },
  { text: 'out.', italic: true },
]

const META = [
  { label: 'Studio', value: 'Design & Development' },
  { label: 'Disciplines', value: 'Web · E-commerce · SEO' },
  { label: 'Availability', value: 'Accepting new projects' },
]

function CtaArrow() {
  return (
    <span className="relative inline-block size-4 overflow-hidden" aria-hidden="true">
      <ArrowRight className="absolute inset-0 size-4 transition-transform duration-500 ease-editorial group-hover:translate-x-full" strokeWidth={1.5} />
      <ArrowRight className="absolute inset-0 size-4 -translate-x-full transition-transform duration-500 ease-editorial group-hover:translate-x-0" strokeWidth={1.5} />
    </span>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const { ready } = useIntro()

  // Pointer position normalised to -0.5…0.5, smoothed for the parallax layers.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.6 })
  const sy = useSpring(my, { stiffness: 60, damping: 20, mass: 0.6 })
  const farX = useTransform(sx, (v) => v * 36)
  const farY = useTransform(sy, (v) => v * 36)
  const nearX = useTransform(sx, (v) => v * 72)
  const nearY = useTransform(sy, (v) => v * 72)
  const markX = useTransform(sx, (v) => v * -28)
  const markY = useTransform(sy, (v) => v * -28)

  const onPointerMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  const fade = (delay) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, delay, ease: EASE },
  })

  return (
    <section
      id="home"
      onPointerMove={onPointerMove}
      className="relative isolate flex min-h-svh flex-col overflow-hidden pt-[4.5rem]"
    >
      {/* Mouse-follow hairline geometry */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden md:block"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 1.6, delay: 0.6 }}
      >
        <motion.span
          style={{ x: farX, y: farY }}
          className="absolute top-[10%] -right-[12vw] block aspect-square w-[52vw] max-w-[820px] rounded-full border border-line"
        />
        <motion.span
          style={{ x: nearX, y: nearY }}
          className="absolute top-[24%] right-[2vw] block aspect-square w-[26vw] max-w-[420px] rounded-full border border-line/70"
        />
        <motion.span style={{ x: markX, y: markY }} className="absolute top-[22%] right-[38%] block text-line">
          <span className="absolute top-0 -left-2 h-px w-4 bg-current" />
          <span className="absolute -top-2 left-0 h-4 w-px bg-current" />
        </motion.span>
        <motion.span style={{ x: markX, y: markY }} className="absolute right-[8%] bottom-[28%] block text-line">
          <span className="absolute top-0 -left-2 h-px w-4 bg-current" />
          <span className="absolute -top-2 left-0 h-4 w-px bg-current" />
        </motion.span>
      </motion.div>

      <div className="container-edge flex flex-1 flex-col justify-center py-16 md:py-24">
        <motion.p {...fade(0.1)} className="eyebrow mb-8 flex items-center gap-3 md:mb-12">
          <motion.span
            className="h-px w-8 origin-left bg-stone"
            initial={{ scaleX: 0 }}
            animate={ready ? { scaleX: 1 } : undefined}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
            aria-hidden="true"
          />
          Web Design &amp; Development Studio
        </motion.p>

        <h1 className="max-w-[15ch] font-serif text-[2.75rem] leading-[1.04] tracking-[-0.025em] text-cream sm:text-6xl md:text-7xl lg:text-[5.75rem] xl:text-[6.5rem]">
          <span className="sr-only">We create digital experiences that make brands stand out.</span>
          <span aria-hidden="true">
            {HEADLINE.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                <motion.span
                  className={`inline-block origin-bottom-left ${word.italic ? 'italic' : ''}`}
                  initial={reduce ? { opacity: 0 } : { y: '110%', rotate: 7, opacity: 1 }}
                  animate={
                    ready
                      ? { y: 0, rotate: 0, opacity: 1, color: word.italic ? '#A49E94' : '#EDE7DC' }
                      : undefined
                  }
                  style={{ color: '#EDE7DC' }}
                  transition={{
                    default: { duration: 1.15, delay: 0.15 + i * 0.06, ease: EASE },
                    color: { duration: 1.2, delay: 1.1, ease: 'easeOut' },
                  }}
                >
                  {word.text}
                </motion.span>
                {i < HEADLINE.length - 1 && ' '}
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:items-end">
          <motion.p
            {...fade(0.85)}
            className="max-w-xl text-base leading-relaxed text-stone md:col-span-6 md:text-lg"
          >
            WEBATELIER is an independent studio where strategy, design and engineering work as one.
            We craft bespoke websites and digital products from the ground up — considered in every
            detail, built on modern technology, and designed to perform long after launch.
          </motion.p>

          <motion.div
            {...fade(1)}
            className="flex flex-col gap-3 sm:flex-row md:col-span-6 md:justify-end"
          >
            <Magnetic strength={0.2}>
              <a
                href="#services"
                className="group flex items-center justify-between gap-6 bg-cream px-7 py-4 text-sm font-medium text-ink transition-[background-color,letter-spacing] duration-500 hover:bg-white"
              >
                Explore Our Services
                <CtaArrow />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                href="#contact"
                className="group relative isolate flex items-center justify-between gap-6 overflow-hidden border border-line px-7 py-4 text-sm font-medium text-cream transition-colors duration-500 hover:border-cream hover:text-ink"
              >
                <span
                  className="absolute inset-0 -z-10 translate-y-full bg-cream transition-transform duration-500 ease-editorial group-hover:translate-y-0"
                  aria-hidden="true"
                />
                Start a Project
                <CtaArrow />
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>

      <motion.div {...fade(1.2)} className="container-edge pb-8">
        <div className="grid grid-cols-1 gap-6 border-t border-line pt-6 sm:grid-cols-3 md:grid-cols-12">
          {META.map((m) => (
            <div key={m.label} className="md:col-span-3">
              <p className="eyebrow mb-2">{m.label}</p>
              <p className="text-sm text-cream">{m.value}</p>
            </div>
          ))}
          <a
            href="#services"
            className="group hidden items-end justify-end gap-2 text-xs tracking-wide text-stone transition-colors hover:text-cream md:col-span-3 md:flex"
            aria-label="Scroll to services"
          >
            Scroll
            <ArrowDown className="size-3.5 animate-bounce [animation-duration:2.4s] motion-reduce:animate-none" strokeWidth={1.5} />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
