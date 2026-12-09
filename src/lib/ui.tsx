import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export const ease = [0.16, 1, 0.3, 1] as const

// Fade-up when scrolled into view.
export function FadeUp({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

// Turns "<b>bold</b>" and "<hl>highlight</hl>" in content strings into styled spans.
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(<b>.*?<\/b>|<hl>.*?<\/hl>)/g)
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('<b>')) return <strong key={i} className="font-semibold text-text">{p.slice(3, -4)}</strong>
        if (p.startsWith('<hl>')) return <span key={i} className="font-medium text-lavender">{p.slice(4, -5)}</span>
        return <span key={i}>{p}</span>
      })}
    </>
  )
}
