import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Journey from './sections/Journey'
import Contact from './sections/Contact'
import CaseStudy from './sections/CaseStudy'

// Simple hash routing: "#case-<id>" shows a project's case study; any other hash is a section on the home page.
function useHash() {
  const [hash, setHash] = useState(() => window.location.hash.slice(1))
  useEffect(() => {
    const on = () => setHash(window.location.hash.slice(1))
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}

export default function App() {
  const hash = useHash()
  const caseId = hash.startsWith('case-') ? hash.slice(5) : null

  // Coming back from a case study, scroll to the section the link points at.
  useEffect(() => {
    if (caseId || !hash) return
    requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView())
  }, [hash, caseId])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col justify-between selection:bg-lavender/30">
        <Cursor />
        <Navbar caseMode={!!caseId} />
        <main className="flex-grow">
          {caseId ? (
            <CaseStudy id={caseId} />
          ) : (
            <>
              <Hero />
              <About />
              <Projects />
              <Skills />
              <Journey />
              <Contact />
            </>
          )}
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
