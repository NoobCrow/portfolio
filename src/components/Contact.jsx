import { useState } from 'react'
import { CheckCircle2, GraduationCap, Loader2, Mail, Send } from 'lucide-react'
import { api } from '../lib/api'
import { education, profile } from '../data'
import { GitHubIcon, LinkedInIcon, Reveal, Section } from './ui'

const socials = [
  { label: 'GitHub', href: profile.github, icon: <GitHubIcon /> },
  { label: 'LinkedIn', href: profile.linkedin, icon: <LinkedInIcon /> },
  { label: 'TryHackMe', href: profile.tryhackme, icon: <span className="font-mono text-xs font-bold">THM</span> },
]

const input =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 dark:border-slate-700 dark:bg-ink dark:text-white'

function ContactForm() {
  const [f, setF] = useState({ name: '', email: '', message: '', website: '' })
  const [state, setState] = useState({ status: 'idle', error: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setState({ status: 'sending', error: '' })
    try {
      await api.contact(f)
      setState({ status: 'sent', error: '' })
      setF({ name: '', email: '', message: '', website: '' })
    } catch (err) {
      setState({ status: 'error', error: err.message })
    }
  }

  if (state.status === 'sent')
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center" role="status">
        <CheckCircle2 className="h-10 w-10 text-emerald-500" />
        <p className="font-semibold text-slate-900 dark:text-white">Message sent. Thank you!</p>
        <button onClick={() => setState({ status: 'idle', error: '' })} className="text-sm text-emerald-600 hover:underline dark:text-emerald-400">
          Send another
        </button>
      </div>
    )

  return (
    <form onSubmit={submit} className="space-y-4 text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700 dark:text-slate-300">Name</span>
          <input className={input} value={f.name} onChange={set('name')} maxLength={100} required autoComplete="name" />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700 dark:text-slate-300">Email</span>
          <input className={input} type="email" value={f.email} onChange={set('email')} maxLength={200} required autoComplete="email" />
        </label>
      </div>
      {/* Honeypot: hidden from people, bots fill it in. */}
      <input
        value={f.website}
        onChange={set('website')}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        name="website"
      />
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-slate-700 dark:text-slate-300">Message</span>
        <textarea className={`${input} min-h-32`} value={f.message} onChange={set('message')} minLength={10} maxLength={3000} required />
      </label>
      {state.status === 'error' && (
        <p role="alert" className="text-sm text-red-500">
          {state.error}
        </p>
      )}
      <button
        disabled={state.status === 'sending'}
        className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:opacity-60"
      >
        {state.status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {state.status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}

export default function Contact() {
  return (
    <>
      <Section id="education" eyebrow="education" title="Where I studied" className="pb-8 sm:pb-8">
        <div className="space-y-4">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.05}>
              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-panel">
                <span className="rounded-lg bg-emerald-500/10 p-2 text-emerald-600 dark:text-emerald-400">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{e.degree}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{e.school}</p>
                  <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {[e.period, e.note].filter(Boolean).join(' · ')}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="contact" title="Let's talk">
        <Reveal>
          <div className="grid gap-8 rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-transparent to-cyan-500/10 p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="text-lg text-slate-700 dark:text-slate-300">
                I&apos;m looking for a Junior Penetration Tester or Cyber Security Analyst role. If you
                have an opening, a CTF team that needs a reverse engineer, or a research idea, I&apos;d
                like to hear from you.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-6 inline-flex items-center gap-2 break-all text-sm font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
              >
                <Mail className="h-4 w-4 shrink-0" /> {profile.email}
              </a>
              <div className="mt-6 flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
            <ContactForm />
          </div>
        </Reveal>
      </Section>

      <footer className="border-t border-slate-200 py-8 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS and Vite.{' '}
          <a href="#/admin" className="opacity-60 hover:opacity-100">
            Admin
          </a>
        </p>
      </footer>
    </>
  )
}
