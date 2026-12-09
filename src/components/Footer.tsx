import { ArrowUp, ArrowUpRight, Download, Mail } from 'lucide-react'
import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-surface-raised/40 pb-12 pt-16 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-3 md:col-span-2">
            <span className="font-display text-2xl font-black tracking-tight">{profile.shortName}<span className="text-lavender">.</span></span>
            <p className="text-sm text-text-muted">{profile.role} · {profile.location}</p>
            <p className="max-w-sm text-xs leading-relaxed text-text-subtle">Building fast, reliable mobile apps for Android and iOS — from first screen to store release.</p>
          </div>
          <div className="space-y-3">
            <h4 className="label text-lavender">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-text-muted transition-colors hover:text-lavender">LinkedIn <ArrowUpRight className="h-3.5 w-3.5" /></a></li>
              <li><a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-text-muted transition-colors hover:text-lavender"><Mail className="h-3.5 w-3.5" />{profile.email}</a></li>
              <li><a href={profile.resume} download="" className="inline-flex items-center gap-2 text-text-muted transition-colors hover:text-lavender"><Download className="h-3.5 w-3.5" />Resume</a></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="label text-lavender">Currently</h4>
            <div className="space-y-1 rounded-xl border border-white/5 bg-surface/60 p-3.5">
              <div className="flex items-center gap-2 text-xs font-medium">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Building at Colourblind Ventures
              </div>
              <p className="font-mono text-xs font-semibold text-lavender">EightyDays · 100K+ users</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-text-subtle sm:flex-row">
          <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-4">
            <p>© 2026 {profile.name}</p>
            <p>Designed &amp; built by Mahima.</p>
          </div>
          <a href="#hero" aria-label="Back to top" className="rounded-full border border-white/10 bg-white/5 p-2 text-text-muted transition-all hover:border-lavender/40 hover:bg-lavender/20 hover:text-lavender">
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
