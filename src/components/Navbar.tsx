import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Mail, Menu, X } from 'lucide-react'
import { profile } from '../data/content'
import Button from './Button'

export const links = [
  { id: 'hero', name: 'Home' },
  { id: 'about', name: 'About' },
  { id: 'projects', name: 'Projects' },
  { id: 'skills', name: 'Skills' },
  { id: 'journey', name: 'Journey' },
  { id: 'contact', name: 'Contact' },
]

export default function Navbar({ caseMode = false }: { caseMode?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30)
      if (caseMode) {
        setActive('projects')
        return
      }
      const y = window.scrollY + 200
      for (let i = links.length - 1; i >= 0; i--) {
        const el = document.getElementById(links[i].id)
        if (el && el.offsetTop <= y) {
          setActive(links[i].id)
          break
        }
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [caseMode])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled ? 'border-b border-white/10 bg-bg/80 py-3.5 shadow-[0_4px_24px_rgba(0,0,0,0.4)] backdrop-blur-lg' : 'border-b border-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#hero" className="group flex items-center gap-2" onClick={() => setOpen(false)}>
            <span className="font-display text-xl font-extrabold tracking-tight transition-colors group-hover:text-lavender">
              {profile.shortName}
              <span className="text-lavender">.</span>
            </span>
            <span className="ml-2 hidden items-center gap-1.5 rounded-full border border-lavender/20 bg-lavender/10 px-2.5 py-0.5 font-mono text-[11px] text-lavender sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Available
            </span>
          </a>

          <nav aria-label="Sections" className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-surface/60 px-3 py-1.5 backdrop-blur-md md:flex">
            {links.map((l) => {
              const on = active === l.id
              return (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  aria-current={on ? 'true' : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 ${on ? 'text-white' : 'text-text-muted hover:text-text'}`}
                >
                  {on && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-lavender/30 bg-white/10 shadow-[0_0_12px_rgba(167,139,250,0.15)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{l.name}</span>
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Button href="#contact" className="hidden !px-4 !py-2 !text-xs sm:inline-flex" icon={<ArrowUpRight className="h-3.5 w-3.5" />}>
              Let’s talk
            </Button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="rounded-xl border border-white/10 bg-white/5 p-2 transition-colors hover:text-lavender md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-bg/[0.98] px-6 pb-8 pt-24 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col">
              <span className="label mb-3 text-lavender">// Navigation</span>
              {links.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className={`flex items-center justify-between border-b border-white/5 py-3 font-display text-2xl font-bold ${active === l.id ? 'text-lavender' : 'hover:text-lavender'}`}
                >
                  {l.name}
                  <span className="font-mono text-xs text-text-subtle">0{i + 1}</span>
                </motion.a>
              ))}
            </div>
            <div className="space-y-4 border-t border-white/10 pt-6">
              <Button href="#contact" variant="accent" className="w-full" onClick={() => setOpen(false)} icon={<ArrowUpRight className="h-4 w-4" />}>
                Let’s talk
              </Button>
              <div className="flex justify-between text-xs text-text-muted">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-lavender">
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a href={`mailto:${profile.email}`} className="flex items-center gap-1.5 hover:text-lavender">
                  <Mail className="h-4 w-4" /> Email
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
