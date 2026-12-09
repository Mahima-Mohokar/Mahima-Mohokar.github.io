import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CodeXml, Plug, Smartphone, Wrench, type LucideIcon } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { skillCategories } from '../data/content'
import { ease } from '../lib/ui'

const icons: Record<string, LucideIcon> = { smartphone: Smartphone, code: CodeXml, plug: Plug, wrench: Wrench }

export default function Skills() {
  const [active, setActive] = useState(skillCategories[0].id)
  const cat = skillCategories.find((c) => c.id === active)!
  return (
    <section id="skills" className="relative overflow-hidden py-24">
      <div className="glow left-1/3 top-1/2 h-96 w-96 bg-lavender/5" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading number="03" label="Toolkit" title="Skills & Stack." subtitle="What I use to take apps from first screen to store release." />

        <div className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-4" role="tablist" aria-label="Skill categories">
          {skillCategories.map((c) => {
            const Icon = icons[c.icon]
            const on = c.id === active
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(c.id)}
                className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-300 ${
                  on ? 'border-lavender/40 bg-surface-raised shadow-[0_0_20px_rgba(167,139,250,0.12)]' : 'border-white/[0.06] bg-surface-card/60 hover:border-white/15 hover:bg-surface-card'
                }`}
              >
                <div className="mb-3 flex w-full items-center justify-between">
                  <span className={`rounded-lg p-2 transition-colors ${on ? 'bg-lavender text-black' : 'bg-white/5 text-text-muted group-hover:text-text'}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[11px] text-text-subtle">{String(c.skills.length).padStart(2, '0')}</span>
                </div>
                <h3 className={`text-sm font-semibold transition-colors ${on ? 'text-lavender' : ''}`}>{c.title}</h3>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-text-subtle">{c.tagline}</p>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={cat.id} role="tabpanel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease }} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cat.skills.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease, delay: i * 0.03 }}
                className="group rounded-xl border border-white/[0.08] bg-surface-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-lavender/30"
              >
                <h4 className="text-base font-bold transition-colors group-hover:text-lavender">{s.name}</h4>
                <p className="mt-2 text-xs leading-relaxed text-text-subtle">{s.note}</p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
