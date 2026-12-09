import type { MouseEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, MapPin, Smartphone, Sparkles, Zap } from 'lucide-react'
import { profile } from '../data/content'
import Button from '../components/Button'
import photo from '../assets/me/mahima.webp' // full photo, never cropped

export default function Hero() {
  const calm = useReducedMotion()
  // The portrait card tilts gently toward the mouse.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const spring = { damping: 25, stiffness: 200 }
  const rotateX = useSpring(useTransform(my, [-300, 300], [6, -6]), spring)
  const rotateY = useSpring(useTransform(mx, [-300, 300], [-6, 6]), spring)

  function onMove(e: MouseEvent<HTMLElement>) {
    if (calm) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - r.left - r.width / 2)
    my.set(e.clientY - r.top - r.height / 2)
  }
  function onLeave() {
    mx.set(0)
    my.set(0)
  }

  return (
    <section id="hero" onMouseMove={onMove} onMouseLeave={onLeave} className="relative flex min-h-[92vh] items-center overflow-hidden pb-20 pt-32 md:pb-28 md:pt-36">
      <div className="glow left-1/2 top-1/4 h-[500px] w-[600px] -translate-x-1/2 -translate-y-1/2 bg-lavender/10" />
      <div className="glow right-10 top-10 h-96 w-96 bg-violet-600/10" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* text and portrait sit in a row from tablet width up */}
        <div className="grid grid-cols-1 items-center gap-12 sm:grid-cols-12 sm:gap-8 lg:gap-8">
          {/* Left: text (7 columns) */}
          <div className="space-y-8 text-left sm:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-lavender/25 bg-surface-raised px-3.5 py-1.5 shadow-sm"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-lavender" />
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-lavender">React Native · Android &amp; iOS</span>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="space-y-2">
              <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-[34px] md:text-5xl lg:text-6xl">
                I build mobile apps <br />
                <span className="bg-gradient-to-r from-lavender via-purple-300 to-indigo-300 bg-clip-text text-transparent">for real-world products.</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl text-base font-normal leading-relaxed text-text-muted md:text-lg lg:text-xl"
            >
              Hi, I’m <span className="font-semibold text-text">{profile.name}</span> — a Senior React Native Developer with 4+ years of building high-quality, scalable apps for real-world products across travel, healthcare and e-commerce.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-wrap items-center gap-4 pt-2">
              <Button href="#projects" variant="accent" className="shadow-[0_0_25px_rgba(167,139,250,0.35)]" icon={<ArrowDownRight className="h-4 w-4" />}>
                View my work
              </Button>
              <Button href="#contact" variant="secondary" icon={<ArrowUpRight className="h-4 w-4" />}>
                Let’s connect
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-xs text-text-subtle"
            >
              <span className="flex items-center gap-2"><Smartphone className="h-3.5 w-3.5 text-lavender" />React Native &amp; TypeScript</span>
              <span className="text-white/20">/</span>
              <span className="flex items-center gap-2"><Zap className="h-3.5 w-3.5 text-lavender" />100K+ users</span>
              <span className="text-white/20">/</span>
              <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-lavender" />{profile.location}</span>
            </motion.div>
          </div>

          {/* Right: portrait card (5 columns) */}
          <div className="flex justify-center sm:col-span-5 lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ rotateX, rotateY, transformPerspective: 1000 }}
              className="group relative w-full max-w-[480px]"
            >
              <div className="absolute -inset-2 -z-10 rounded-2xl bg-gradient-to-br from-lavender/20 via-purple-900/10 to-transparent blur-md transition-all duration-500 group-hover:blur-lg" />
              <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-2xl border border-lavender/30 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />

              <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-surface-card shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-surface-raised/90 px-4 py-2.5 backdrop-blur-md">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-text-subtle">MAHIMA.JPG</span>
                </div>
                <div className="relative w-full overflow-hidden bg-neutral-950">
                  <img src={photo} alt="Mahima Mohokar working on her laptop in a café" width={1000} height={750} fetchPriority="high" className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105" />
                                  </div>
                <div className="m-3 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-surface/90 p-3 shadow-lg">
                  <div>
                    <p className="text-xs font-semibold">{profile.name}</p>
                    <p className="font-mono text-[11px] text-lavender">Senior React Native Dev</p>
                  </div>
                  <span className="inline-flex items-center rounded border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400">Open to roles</span>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -left-4 -top-4 flex items-center gap-2 rounded-xl border border-white/[0.12] bg-surface-raised/95 px-3.5 py-2 shadow-xl backdrop-blur-md sm:-left-6"
              >
                <Sparkles className="h-3.5 w-3.5 text-lavender" />
                <span className="text-xs font-medium">3 Shipped Applications</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
