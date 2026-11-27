import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { EASE } from '../site.js'

const STEPS = [
  {
    title: 'Discovery',
    duration: 'Week 1',
    text: 'We start by listening. Workshops and research uncover your goals, your audience and the competitive landscape — so every decision that follows has a reason behind it.',
  },
  {
    title: 'Strategy',
    duration: 'Week 1–2',
    text: 'Insights become a clear plan: site architecture, content priorities, user journeys and the technical approach. One shared direction before a single pixel is drawn.',
  },
  {
    title: 'Design',
    duration: 'Week 2–4',
    text: 'We explore, refine and prototype. Typography, layout and interaction are crafted in close collaboration with you, reviewed on real devices at every stage.',
  },
  {
    title: 'Development',
    duration: 'Week 4–7',
    text: 'Designs are engineered into fast, accessible, maintainable code. Rigorous testing across browsers and devices ensures it looks and performs exactly as intended.',
  },
  {
    title: 'Launch & Beyond',
    duration: 'Ongoing',
    text: 'We handle deployment, analytics and handover — then stay close. Ongoing support and optimisation keep your site sharp as your business evolves.',
  },
]

export default function Approach() {
  const [active, setActive] = useState(0)

  return (
    <section id="about" className="border-t border-line bg-surface py-24 md:py-36">
      <div className="container-edge grid gap-16 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <Reveal>
              <p className="eyebrow flex items-center gap-3">
                <span className="text-cream">02</span>
                <span className="h-px w-8 bg-line" aria-hidden="true" />
                Our Approach
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-8 font-serif text-[2.25rem] leading-[1.08] tracking-[-0.015em] text-cream sm:text-5xl lg:text-[3.5rem]">
                A considered process, from <em className="text-stone">discovery</em> to launch.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-stone md:text-lg">
                Great work is rarely accidental. Our process keeps projects transparent, collaborative
                and on schedule — while leaving room for the ideas that make a site exceptional.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-10 flex items-baseline gap-2 font-serif text-stone" aria-live="polite">
                <span className="relative inline-block h-[1.15em] w-[1.4ch] overflow-hidden text-3xl leading-none text-cream">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={active}
                      className="absolute inset-0"
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '-100%' }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      0{active + 1}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="text-sm">/ 0{STEPS.length}</span>
                <span className="sr-only">Step {active + 1}: {STEPS[active].title}</span>
              </p>
            </Reveal>
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <ol className="border-t border-line">
            {STEPS.map((step, i) => {
              const isOpen = active === i
              const reached = i <= active
              const panelId = `step-panel-${i}`
              const buttonId = `step-button-${i}`
              return (
                <Reveal as="li" key={step.title} delay={i * 0.05} className="relative border-b border-line">
                  {/* Timeline */}
                  <span className="absolute top-0 bottom-0 left-[0.3125rem] w-px bg-line" aria-hidden="true" />
                  <motion.span
                    className="absolute top-0 bottom-0 left-[0.3125rem] w-px origin-top bg-cream"
                    initial={false}
                    animate={{ scaleY: i < active ? 1 : isOpen ? 0.5 : 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    aria-hidden="true"
                  />
                  <motion.span
                    className="absolute top-[2.15rem] left-0 size-[0.6875rem] rounded-full border md:top-[2.6rem]"
                    initial={false}
                    animate={{
                      backgroundColor: isOpen ? '#EDE7DC' : '#141414',
                      borderColor: reached ? '#EDE7DC' : '#A49E94',
                      scale: isOpen ? 1.15 : 1,
                    }}
                    transition={{ duration: 0.5, ease: EASE }}
                    aria-hidden="true"
                  />

                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setActive(i)}
                      className="group flex w-full items-center justify-between gap-6 py-7 pl-12 text-left md:py-9"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className={`font-serif text-base italic transition-colors duration-500 ${isOpen ? 'text-cream' : 'text-stone'}`}>
                          0{i + 1}
                        </span>
                        <span
                          className={`font-serif text-2xl transition-[color,transform] duration-500 ease-editorial md:text-[1.875rem] ${
                            isOpen ? 'text-cream' : 'text-stone group-hover:translate-x-1 group-hover:text-cream'
                          }`}
                        >
                          {step.title}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-5">
                        <span className="eyebrow hidden sm:inline">{step.duration}</span>
                        <span
                          className={`flex size-8 items-center justify-center rounded-full border transition-all duration-500 ease-editorial ${
                            isOpen
                              ? 'rotate-45 border-cream text-cream'
                              : 'border-line text-stone group-hover:border-stone group-hover:text-cream'
                          }`}
                          aria-hidden="true"
                        >
                          <Plus className="size-3.5" strokeWidth={1.5} />
                        </span>
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ height: { duration: 0.6, ease: EASE }, opacity: { duration: 0.4 } }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial={{ y: 12 }}
                          animate={{ y: 0 }}
                          transition={{ duration: 0.6, ease: EASE }}
                          className="pb-9 pl-12 md:pb-11"
                        >
                          <span className="eyebrow mb-3 block sm:hidden">{step.duration}</span>
                          <p className="max-w-lg text-[0.9375rem] leading-relaxed text-stone">{step.text}</p>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
