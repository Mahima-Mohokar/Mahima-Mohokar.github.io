import type { ReactNode } from 'react'

// Pill button. Variants: accent (lavender), primary (glass that turns lavender), secondary (raised).
// Hover: colour change, soft lavender glow, icon nudges up-right.

type Props = {
  children: ReactNode
  href: string
  icon?: ReactNode
  variant?: 'accent' | 'primary' | 'secondary'
  download?: boolean
  className?: string
  onClick?: () => void
}

const variants = {
  accent: 'bg-lavender text-black font-semibold shadow-[0_0_15px_rgba(167,139,250,0.25)] hover:bg-[#b9a3ff] hover:shadow-[0_0_28px_rgba(167,139,250,0.45)]',
  primary: 'bg-white/10 text-text border border-white/15 hover:bg-lavender hover:text-black hover:border-lavender hover:shadow-[0_0_20px_rgba(167,139,250,0.3)]',
  secondary: 'bg-surface-raised/70 text-text border border-white/10 hover:bg-surface-raised hover:border-lavender/40',
}

export default function Button({ children, href, icon, variant = 'primary', download, className = '', onClick }: Props) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      onClick={onClick}
      {...(download ? { download: '' } : {})}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex select-none items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 active:scale-[0.98] ${variants[variant]} ${className}`}
    >
      <span>{children}</span>
      {icon && <span className="ml-2 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">{icon}</span>}
    </a>
  )
}
