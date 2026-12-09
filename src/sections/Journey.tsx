import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { journey } from '../data/content'
import { ease } from '../lib/ui'

export default function Journey() {
  return (
    <section id="journey" className="relative overflow-hidden py-24">
      <div className="glow right-1/4 top-1/2 h-80 w-80 bg-purple-900/10" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading number="04" label="Experience" title="My Journey." subtitle="Where I’ve worked and what I’ve built along the way." />
        <ol className="relative mx-auto max-w-4xl space-y-12 border-l border-white/10 pl-6 sm:pl-10">
          {journey.map((j, i) => (
            <motion.li
              key={j.org}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, ease, delay: i * 0.1 }}
              className="group relative"
            >
              <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-lavender bg-bg shadow-[0_0_12px_rgba(167,139,250,0.5)] transition-transform duration-300 group-hover:scale-125 sm:-left-[47px]">
                <span className="h-1.5 w-1.5 rounded-full bg-lavender" />
              </span>
              <div className="rounded-2xl border border-white/[0.08] bg-surface-card p-6 shadow-md transition-all duration-300 hover:border-lavender/30 group-hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-lavender/20 bg-lavender/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-lavender">{j.period}</span>
                    <span className="font-mono text-xs text-text-subtle">// {j.tag}</span>
                  </div>
                  <span className="rounded border border-white/5 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-text-muted">{j.org}</span>
                </div>
                <h3 className="mb-2 text-lg font-bold transition-colors group-hover:text-lavender sm:text-xl">{j.title}</h3>
                <p className="text-sm leading-relaxed text-text-muted">{j.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
