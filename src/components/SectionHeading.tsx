import { motion } from 'framer-motion'
import { ease } from '../lib/ui'

// Section title: numbered tag + monospace label, big display title, short subtitle.
export default function SectionHeading({ number, label, title, subtitle }: { number: string; label: string; title: string; subtitle?: string }) {
  const view = { once: true, margin: '-40px' }
  return (
    <div className="mb-12 max-w-3xl md:mb-16">
      <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ duration: 0.5, ease }} className="mb-3 flex items-center gap-3">
        <span className="rounded border border-lavender/20 bg-lavender/10 px-2 py-0.5 font-mono text-xs text-lavender">{number}</span>
        <span className="label text-text-muted">// {label}</span>
      </motion.div>
      <motion.h2 initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ duration: 0.6, ease, delay: 0.08 }} className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ duration: 0.6, ease, delay: 0.16 }} className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
