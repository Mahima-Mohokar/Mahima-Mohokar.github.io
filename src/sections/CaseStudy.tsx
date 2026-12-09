import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react'
import Button from '../components/Button'
import { projects } from '../data/content'
import { shotsFor } from '../data/shots'
import { ease } from '../lib/ui'

// Full case study for one project, opened from "Case Study" (address: #case-<project id>).
export default function CaseStudy({ id }: { id: string }) {
  const index = projects.findIndex((p) => p.id === id)
  const p = projects[index]
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!p) {
    return (
      <section className="mx-auto max-w-3xl px-4 pb-24 pt-40 text-center">
        <p className="font-mono text-xs text-lavender">// 404</p>
        <h1 className="mt-3 font-display text-4xl font-bold">Project not found.</h1>
        <Button href="#projects" variant="secondary" className="mt-8" icon={<ArrowLeft className="h-4 w-4" />}>Back to projects</Button>
      </section>
    )
  }

  const shots = shotsFor(p.id)
  const next = projects[(index + 1) % projects.length]
  const meta = [
    { label: 'Company', value: p.company },
    { label: 'Timeline', value: p.years },
    { label: 'Role', value: p.role },
    { label: 'Platforms', value: 'Android & iOS' },
  ]

  return (
    <article className="relative overflow-hidden pb-24 pt-32 md:pt-36">
      <div className="glow left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2" style={{ backgroundColor: `${p.accent}1f` }} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <a href="#projects" className="group inline-flex items-center gap-2 font-mono text-xs text-text-muted transition-colors hover:text-lavender">
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" /> Back to projects
        </a>

        <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="mt-8 max-w-3xl">
          <div className="mb-3 flex items-center gap-3">
            <span className="rounded border border-lavender/20 bg-lavender/10 px-2 py-0.5 font-mono text-xs text-lavender">0{index + 1}</span>
            <span className="label text-text-muted">// Case study · {p.category}</span>
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">{p.title}</h1>
          <p className="mt-2 font-mono text-sm text-text-muted">{p.tagline}</p>
          <p className="mt-6 text-base leading-relaxed text-text-muted sm:text-lg">{p.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={p.live.url} variant="accent" icon={<ExternalLink className="h-4 w-4" />}>Open on {p.live.label}</Button>
          </div>
        </motion.header>

        <motion.dl initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.1 }} className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.label} className="rounded-xl border border-white/[0.08] bg-surface-card p-4">
              <dt className="label mb-1 text-[11px] text-text-subtle">{m.label}</dt>
              <dd className="text-sm font-semibold">{m.value}</dd>
            </div>
          ))}
        </motion.dl>

        {/* all screens */}
        <section className="mt-16" aria-label={`${p.title} screens`}>
          <div className="mb-6 flex items-center justify-between">
            <span className="label text-lavender">// Screens</span>
            <span className="font-mono text-[11px] text-text-subtle">From the {p.title} store listing</span>
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0">
            {shots.map((s, i) => (
              <motion.figure
                key={s.src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease, delay: i * 0.05 }}
                className="group w-[220px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-surface-card"
              >
                <img src={s.src} alt={s.alt} loading="lazy" className="block w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                <figcaption className="border-t border-white/[0.06] px-3 py-2 font-mono text-[11px] text-text-muted">{s.caption}</figcaption>
              </motion.figure>
            ))}
          </div>
        </section>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <section className="lg:col-span-8">
            <span className="label text-lavender">// What I built</span>
            <ul className="mt-5 space-y-3">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-surface-card/60 p-4 text-sm leading-relaxed transition-colors hover:border-lavender/30">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lavender" />
                  {h}
                </li>
              ))}
            </ul>
          </section>
          <aside className="lg:col-span-4">
            <span className="label text-lavender">// Tech stack</span>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="rounded-md border border-white/[0.06] bg-white/5 px-2.5 py-1 font-mono text-xs text-text-muted">{t}</span>
              ))}
            </div>
          </aside>
        </div>

        <a href={`#case-${next.id}`} className="group mt-20 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-surface-card p-6 transition-all hover:border-lavender/30">
          <span>
            <span className="label block text-text-subtle">Next project</span>
            <span className="mt-1 block font-display text-2xl font-bold transition-colors group-hover:text-lavender">{next.title}</span>
          </span>
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </article>
  )
}
