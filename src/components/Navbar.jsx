import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Command, Menu, Moon, Sun, X } from 'lucide-react'
import { toggleTheme, useTheme } from '../lib/theme'
import CommandPalette from './CommandPalette'

const links = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['AI', 'ai'],
  ['GitHub', 'github'],
  ['Lab', 'lab'],
  ['Contact', 'contact'],
]

export default function Navbar({ home }) {
  const dark = useTheme()
  const [open, setOpen] = useState(false)
  const [palette, setPalette] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.2 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Highlight the section currently in view (home route only).
  useEffect(() => {
    if (!home) {
      setActive('')
      return undefined
    }
    const els = links.map(([, id]) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [home])

  const href = (id) => (home ? `#${id}` : `#/`)
  const go = (id) => (e) => {
    setOpen(false)
    if (!home) {
      e.preventDefault()
      window.location.hash = '#/'
      setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60)
    }
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition ${
          scrolled || open || !home
            ? 'border-b border-slate-200 bg-white/80 backdrop-blur-lg dark:border-slate-800 dark:bg-ink/80'
            : ''
        }`}
      >
        <motion.div
          style={{ scaleX: progress }}
          className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-emerald-400 to-cyan-400"
        />
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
          <a href="#/" onClick={() => window.scrollTo({ top: 0 })} className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
            <span className="text-emerald-500">~/</span>noobcrow
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map(([label, id]) => (
              <li key={id}>
                <a
                  href={href(id)}
                  onClick={go(id)}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition hover:text-emerald-600 dark:hover:text-emerald-400 ${
                    active === id ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setPalette(true)}
              aria-label="Open command palette"
              className="hidden items-center gap-2 rounded-md border border-slate-300 px-2.5 py-1.5 text-xs text-slate-500 transition hover:border-emerald-500 hover:text-emerald-600 sm:flex dark:border-slate-700 dark:text-slate-400 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
            >
              <Command className="h-3.5 w-3.5" />
              <span className="font-mono">Ctrl K</span>
            </button>
            <button
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="rounded-md p-2 text-slate-600 transition hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="rounded-md p-2 text-slate-600 hover:bg-slate-200/70 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <ul className="border-t border-slate-200 px-5 pb-4 pt-2 lg:hidden dark:border-slate-800">
            {links.map(([label, id]) => (
              <li key={id}>
                <a
                  href={href(id)}
                  onClick={go(id)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </>
  )
}
