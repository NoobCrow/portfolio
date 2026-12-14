import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Mail, MapPin, ShieldCheck } from 'lucide-react'
import { profile } from '../data'
import { GitHubIcon, LinkedInIcon } from './ui'
import Typewriter from './Typewriter'

const phrases = [
  'web application pentester.',
  'server & network pentester.',
  'CTF reverse engineer.',
  'builder of secure systems.',
]

function Avatar() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="relative mx-auto h-44 w-44 sm:h-52 sm:w-52">
      <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-emerald-400 via-cyan-400 to-sky-500 opacity-70 blur-md" />
      {failed ? (
        <div className="relative flex h-full w-full items-center justify-center rounded-full border-2 border-white bg-slate-800 text-5xl font-bold text-emerald-400 dark:border-ink">
          FL
        </div>
      ) : (
        <img
          src="/photo.png"
          alt="Portrait of Farhan Labib"
          onError={() => setFailed(true)}
          className="relative h-full w-full rounded-full border-2 border-white object-cover object-top dark:border-ink"
        />
      )}
    </div>
  )
}

function Terminal() {
  const lines = [
    ['whoami', 'farhan labib // noobcrow'],
    ['cat focus.txt', 'web app pentesting · server pentesting · reverse engineering'],
    ['ls ./proof', 'CTF finalist · NASA Space Apps Global Nominee'],
    ['status', 'open to junior pentester / security analyst roles'],
  ]
  return (
    <div className="mx-auto w-full max-w-xl overflow-hidden rounded-xl border border-slate-200 bg-slate-900 shadow-xl dark:border-slate-700/60">
      <div className="flex items-center gap-1.5 border-b border-slate-700/60 bg-slate-800/70 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-red-400/80" />
        <span className="h-3 w-3 rounded-full bg-amber-400/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        <span className="ml-3 font-mono text-xs text-slate-400">kali@noobcrow: ~</span>
      </div>
      <div className="space-y-3 p-5 font-mono text-[13px] leading-relaxed sm:text-sm">
        {lines.map(([cmd, out]) => (
          <div key={cmd}>
            <p className="text-emerald-400">
              <span className="text-slate-500">$ </span>
              {cmd}
            </p>
            <p className="text-slate-300">{out}</p>
          </div>
        ))}
        <p className="caret text-emerald-400">
          <span className="text-slate-500">$ </span>
        </p>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" /> Open to junior pentest / security analyst roles
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>
          <p className="mt-3 text-lg font-semibold text-slate-700 sm:text-xl dark:text-slate-200">
            {profile.role}
          </p>
          <p className="mt-2 h-7 font-mono text-base text-emerald-600 dark:text-emerald-400">
            <span className="text-slate-400">&gt; </span>
            <Typewriter phrases={phrases} />
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            {profile.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> {profile.location}
            </span>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-emerald-500">
              <Mail className="h-4 w-4" /> {profile.email}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              View projects <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
            >
              <Download className="h-4 w-4" /> Download CV
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-slate-300 p-2.5 text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
            >
              <GitHubIcon />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-slate-300 p-2.5 text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
            >
              <LinkedInIcon />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
        >
          <Avatar />
          <Terminal />
        </motion.div>
      </div>
    </section>
  )
}
