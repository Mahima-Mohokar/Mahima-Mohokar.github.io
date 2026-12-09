import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { projects, type Project } from '../data/content'
import { shotsFor } from '../data/shots'

const tabs = ['ALL', 'TRAVEL', 'HEALTHCARE', 'COMMERCE'] as const

// Preview: three real store screens side by side on a dark panel.
export function Preview({ p }: { p: Project }) {
  const shots = shotsFor(p.id).slice(0, 3)
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-surface-raised shadow-lg transition-all duration-500 group-hover:shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(70% 70% at 50% 100%, ${p.accent}2e, transparent 70%)` }} />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-[3%] px-[6%] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          {shots.map((s, k) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              loading="lazy"
              draggable={false}
              className={`block rounded-t-2xl ${k === 1 ? 'z-10 w-[31%] shadow-2xl' : 'w-[28%] translate-y-[6%] opacity-80'}`}
            />
          ))}
        </div>
      </div>
      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-white/10 bg-bg/80 px-3 py-1 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: p.accent }} />
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider">{p.filter}</span>
      </div>
      <a
        href={p.live.url}
        target="_blank"
        rel="noopener noreferrer"
        title={`Open ${p.title} (${p.live.label})`}
        aria-label={`Open ${p.title} on ${p.live.label}`}
        className="absolute right-3 top-3 rounded-full border border-white/10 bg-bg/80 p-2.5 shadow-md backdrop-blur-md transition-all hover:scale-110 hover:text-lavender"
      >
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof tabs)[number]>('ALL')
  const list = filter === 'ALL' ? projects : projects.filter((p) => p.filter === filter)

  return (
    <section id="projects" className="relative overflow-hidden py-24">
      <div className="glow right-0 top-1/3 h-96 w-96 bg-lavender/5" />
      <div className="glow bottom-10 left-10 h-96 w-96 bg-purple-900/10" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="[&>div]:mb-0">
            <SectionHeading number="02" label="Selected work" title="Featured Projects." subtitle="Apps I’ve built and shipped on Android and iOS — travel, healthcare and fashion commerce." />
          </div>
          <div className="flex items-center gap-1.5 self-start rounded-full border border-white/[0.08] bg-surface-raised/80 p-1 md:self-auto" role="tablist" aria-label="Filter projects">
            {tabs.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={filter === t}
                onClick={() => setFilter(t)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-all duration-200 ${filter === t ? 'bg-lavender font-semibold text-black shadow-sm' : 'text-text-muted hover:text-text'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-16">
          <AnimatePresence mode="popLayout">
            {list.map((p, index) => {
              const even = index % 2 === 0
              return (
                <motion.article
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-surface-card shadow-xl transition-colors duration-500 hover:border-lavender/30"
                >
                  <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-20 blur-[90px] transition-opacity duration-500 group-hover:opacity-40" style={{ backgroundColor: p.accent }} />
                  <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
                    <div className={`order-1 lg:col-span-7 ${even ? 'lg:order-2' : 'lg:order-1'}`}>
                      <Preview p={p} />
                    </div>
                    <div className={`order-2 space-y-5 lg:col-span-5 ${even ? 'lg:order-1' : 'lg:order-2'}`}>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-medium uppercase tracking-wider text-lavender">{p.category}</span>
                        <span className="font-mono text-xs text-text-subtle">0{index + 1} // {p.years}</span>
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-bold transition-colors group-hover:text-lavender sm:text-3xl">{p.title}</h3>
                        <p className="mt-1 font-mono text-xs text-text-muted sm:text-sm">{p.tagline}</p>
                      </div>
                      <p className="text-sm leading-relaxed text-text-muted sm:text-base">{p.description}</p>
                      <div className="space-y-2 pt-1">
                        {p.highlights.slice(0, 2).map((h) => (
                          <div key={h} className="flex items-start gap-2 text-xs">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lavender" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {p.tech.map((t) => (
                          <span key={t} className="rounded-md border border-white/[0.06] bg-white/5 px-2.5 py-1 font-mono text-[11px] text-text-muted">{t}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-3 pt-3">
                        <Button href={p.live.url} variant="accent" className="!px-4 !py-2 !text-xs" icon={<ExternalLink className="h-3.5 w-3.5" />}>
                          {p.live.label}
                        </Button>
                        <Button href={`#case-${p.id}`} variant="secondary" className="!px-4 !py-2 !text-xs" icon={<ArrowRight className="h-3.5 w-3.5" />}>
                          Case Study
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
