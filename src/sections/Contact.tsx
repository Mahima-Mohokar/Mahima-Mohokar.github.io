import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, Download, Mail, Send, Sparkles } from 'lucide-react'
import Button from '../components/Button'
import Toast from '../components/Toast'
import { profile } from '../data/content'
import { FadeUp } from '../lib/ui'

const field =
  'w-full rounded-xl border border-white/10 bg-surface-card px-3.5 py-2.5 text-sm text-text placeholder:text-text-subtle transition-colors focus:border-lavender focus:outline-none'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [toast, setToast] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setToast(true)
      setTimeout(() => setCopied(false), 2500)
      setTimeout(() => setToast(false), 3000)
    } catch {
      /* clipboard blocked; the address is shown on the page */
    }
  }

  // The form opens the visitor's email app with the message filled in.
  function submit(e: FormEvent) {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24">
      <Toast message="Email copied to clipboard!" visible={toast} />
      <div className="glow bottom-0 left-1/2 h-[450px] w-[700px] -translate-x-1/2 bg-lavender/10" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface-card p-8 shadow-2xl sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute inset-0 opacity-25" style={{ backgroundSize: '40px 40px', backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)' }} />
          <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-lavender/20 bg-lavender/10 px-3 py-1">
                <Sparkles className="h-3.5 w-3.5 text-lavender" />
                <span className="label font-semibold text-lavender">Let’s connect</span>
              </div>
              <h2 className="font-display text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
                Let’s build something{' '}
                <span className="bg-gradient-to-r from-lavender via-purple-300 to-indigo-300 bg-clip-text text-transparent">meaningful.</span>
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
                Have a mobile app to build, or a role on your React Native team? Send a message or email me directly.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button href={`mailto:${profile.email}`} variant="accent" className="!py-3.5 shadow-[0_0_25px_rgba(167,139,250,0.35)]" icon={<ArrowUpRight className="h-4 w-4" />}>
                  Email me
                </Button>
                <button
                  type="button"
                  onClick={copy}
                  title="Copy email address to clipboard"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface-raised px-5 py-3.5 text-sm font-medium transition-all duration-200 hover:border-lavender/40 hover:bg-white/10"
                >
                  {copied ? <><Check className="h-4 w-4 text-emerald-400" /><span className="font-mono text-xs text-emerald-400">Copied!</span></> : <><Copy className="h-4 w-4 text-lavender" /><span className="font-mono text-xs">Copy email</span></>}
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6 text-sm">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/5 px-4 py-2 text-text-muted transition-all hover:bg-white/10 hover:text-lavender">
                  LinkedIn <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
                <a href={profile.resume} download="" className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/5 px-4 py-2 text-text-muted transition-all hover:bg-white/10 hover:text-lavender">
                  <Download className="h-4 w-4" /> Resume
                </a>
                <span className="flex items-center gap-2 font-mono text-xs text-text-subtle"><Mail className="h-4 w-4" />{profile.email}</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-surface-raised/90 p-6 shadow-xl backdrop-blur-md sm:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-base font-bold">Send a message</h3>
                  <span className="font-mono text-[11px] text-lavender">Opens your email app</span>
                </div>
                {sent ? (
                  <div className="space-y-4 py-6 text-center">
                    <Check className="mx-auto h-8 w-8 text-emerald-400" />
                    <p className="text-sm">Your email app should be open with the message ready to send.</p>
                    <button type="button" onClick={() => setSent(false)} className="font-mono text-xs text-lavender hover:underline">Write another</button>
                  </div>
                ) : (
                  <form onSubmit={submit} className="space-y-4">
                    <div>
                      <label htmlFor="c-name" className="mb-1.5 block font-mono text-xs uppercase text-text-muted">Name</label>
                      <input id="c-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className={field} />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="mb-1.5 block font-mono text-xs uppercase text-text-muted">Email</label>
                      <input id="c-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" className={field} />
                    </div>
                    <div>
                      <label htmlFor="c-msg" className="mb-1.5 block font-mono text-xs uppercase text-text-muted">Message</label>
                      <textarea id="c-msg" required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project or role…" className={`${field} resize-none`} />
                    </div>
                    <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 py-3 text-sm font-semibold shadow-md transition-all duration-200 hover:border-lavender hover:bg-lavender hover:text-black">
                      <Send className="h-4 w-4" /> Send message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
