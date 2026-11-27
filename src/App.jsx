import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Approach from './components/Approach.jsx'
import WhyUs from './components/WhyUs.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Instagram from './components/Instagram.jsx'
import Footer from './components/Footer.jsx'
import Intro from './components/Intro.jsx'
import Cursor from './components/Cursor.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import { IntroContext, hasSeenIntro, markIntroSeen } from './intro.js'

export default function App() {
  // Intro plays once per browser session (skipped entirely for reduced motion).
  const [introDone, setIntroDone] = useState(hasSeenIntro)
  const finishIntro = useCallback(() => {
    markIntroSeen()
    setIntroDone(true)
  }, [])
  const intro = useMemo(() => ({ ready: introDone }), [introDone])

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={intro}>
        <AnimatePresence>{!introDone && <Intro key="intro" onDone={finishIntro} />}</AnimatePresence>

        <a
          href="#services"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-cream focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Cursor />
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Approach />
          <WhyUs />
          <Projects />
          <Contact />
          <Instagram />
        </main>
        <Footer />
      </IntroContext.Provider>
    </MotionConfig>
  )
}
