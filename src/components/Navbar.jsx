import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import ArrowSwap from './ArrowSwap.jsx'
import Magnetic from './Magnetic.jsx'
import { CONTACT_EMAIL, EASE, LOGO_SRC, NAV_LINKS } from '../site.js'
import { useIntro } from '../intro.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const { ready } = useIntro()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open
            ? 'border-line bg-ink/85 backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <nav className="container-edge flex h-[4.5rem] items-center justify-between" aria-label="Primary">
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="block shrink-0"
          >
            <img
              src={LOGO_SRC}
              alt="WEBATELIER Logo"
              width={709}
              height={709}
              decoding="async"
              className="aspect-square size-10 rounded-full object-contain md:size-11"
            />
          </a>

          <ul className="hidden items-center gap-10 md:flex">
            {NAV_LINKS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`group relative text-[0.8125rem] tracking-wide transition-colors duration-300 ${
                    active === id ? 'text-cream' : 'text-stone hover:text-cream'
                  }`}
                >
                  <span className="relative block overflow-hidden">
                    <span className="block transition-transform duration-500 ease-editorial group-hover:-translate-y-full">{label}</span>
                    <span className="absolute inset-0 block translate-y-full text-cream transition-transform duration-500 ease-editorial group-hover:translate-y-0" aria-hidden="true">
                      {label}
                    </span>
                  </span>
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px w-full bg-cream transition-transform duration-500 ease-editorial ${
                      active === id ? 'origin-left scale-x-100' : 'origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>

          <Magnetic strength={0.3} className="hidden md:block">
            <a
              href="#contact"
              className="group relative isolate inline-flex items-center gap-2 overflow-hidden border border-line px-5 py-2.5 text-[0.8125rem] text-cream transition-colors duration-500 hover:border-cream hover:text-ink"
            >
              <span
                className="absolute inset-0 -z-10 translate-y-full bg-cream transition-transform duration-500 ease-editorial group-hover:translate-y-0"
                aria-hidden="true"
              />
              Start a Project
              <ArrowSwap className="size-3.5" strokeWidth={1.5} />
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 p-2 text-cream md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col bg-ink pt-[4.5rem] md:hidden"
          >
            <ul className="container-edge flex flex-1 flex-col justify-center gap-2">
              {NAV_LINKS.map(({ id, label }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.06 * i + 0.1, ease: EASE }}
                  className="border-b border-line"
                >
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-5 font-serif text-4xl text-cream"
                  >
                    {label}
                    <span className="eyebrow">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="container-edge pb-10">
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-stone">
                {CONTACT_EMAIL}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
