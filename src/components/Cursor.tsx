import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

// Desktop-only cursor: a lavender dot locked to the mouse, plus a ring that follows quickly
// and grows over links, buttons and form fields.
export default function Cursor() {
  const calm = useReducedMotion()
  const [on, setOn] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hover, setHover] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  // high stiffness + low mass = the ring keeps up with fast mouse moves
  const rx = useSpring(x, { stiffness: 1200, damping: 60, mass: 0.15 })
  const ry = useSpring(y, { stiffness: 1200, damping: 60, mass: 0.15 })

  useEffect(() => {
    if (calm || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setOn(true)
    document.documentElement.classList.add('cursor-on')
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      setHover(!!(e.target as HTMLElement).closest('a, button, [role="button"], input, textarea, select'))
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      document.documentElement.classList.remove('cursor-on')
    }
  }, [calm, x, y])

  if (!on) return null
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]" style={{ opacity: visible ? 1 : 0 }}>
      <motion.div
        className="absolute left-0 top-0 rounded-full border"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hover ? 48 : 32,
          height: hover ? 48 : 32,
          backgroundColor: hover ? 'rgba(167,139,250,0.12)' : 'rgba(167,139,250,0.02)',
          borderColor: hover ? 'rgba(167,139,250,0.8)' : 'rgba(167,139,250,0.3)',
        }}
        transition={{ duration: 0.15 }}
      />
      <motion.div
        className="absolute left-0 top-0 h-2 w-2 rounded-full bg-lavender shadow-[0_0_8px_rgba(167,139,250,0.8)]"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hover ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  )
}
