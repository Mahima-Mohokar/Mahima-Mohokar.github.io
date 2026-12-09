import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Gauge, MapPinned, Rocket, ShieldCheck, type LucideIcon } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { about } from '../data/content'
import { ease, FadeUp, Rich } from '../lib/ui'

const icons: LucideIcon[] = [Gauge, MapPinned, Rocket, ShieldCheck]

export default function About() {
  const [open, setOpen] = useState(0)
  return (
    <section id="about" className="relative overflow-hidden py-24">
      <div className="glow left-0 top-1/2 h-80 w-80 bg-lavender/5" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading number="01" label="About me" title="A little about me." subtitle="Mobile engineering with care for speed, reliability and the details users feel." />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <FadeUp className="space-y-6 text-base leading-relaxed text-text-muted sm:text-lg lg:col-span-7">
            {about.paragraphs.map((p) => (
              <p key={p}><Rich text={p} /></p>
            ))}
            <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-3">
              {about.quick.map((q, i) => (
                <div key={q.label} className={`rounded-xl border border-white/[0.08] bg-surface-card p-4 transition-colors duration-300 hover:border-white/15 ${i === 2 ? 'col-span-2 sm:col-span-1' : ''}`}>
                  <span className="label mb-1 block text-[11px] text-text-subtle">{q.label}</span>
                  <span className={`text-sm font-semibold ${i === 0 ? 'text-lavender' : ''}`}>{q.value}</span>
                </div>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="space-y-4 lg:col-span-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="label text-lavender">// What I do best</span>
              <span className="font-mono text-[11px] text-text-subtle">Tap to read</span>
            </div>
            <div className="space-y-3">
              {about.strengths.map((s, i) => {
                const Icon = icons[i]
                const on = open === i
                return (
                  <motion.button
                    key={s.title}
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-expanded={on}
                    whileHover={{ scale: 1.01 }}
                    className={`block w-full rounded-xl border p-4 text-left transition-all duration-300 ${
                      on ? 'border-lavender/40 bg-surface-raised shadow-[0_0_20px_rgba(167,139,250,0.15)]' : 'border-white/[0.06] bg-surface-card/60 hover:border-white/15 hover:bg-surface-card'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className={`rounded-lg p-2 transition-colors ${on ? 'bg-lavender text-black' : 'bg-white/5 text-text-muted'}`}>
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className={`text-sm font-semibold transition-colors ${on ? 'text-lavender' : ''}`}>{s.title}</span>
                      </div>
                      <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${on ? 'border-lavender/30 bg-lavender/10 text-lavender' : 'border-white/10 bg-white/5 text-text-subtle'}`}>{s.tag}</span>
                    </div>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease }}
                          className="overflow-hidden pl-11 text-xs leading-relaxed text-text-muted"
                        >
                          <span className="block pt-2.5">{s.text}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.button>
                )
              })}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
