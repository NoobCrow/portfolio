import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, CornerDownLeft, Download, FileText, Moon, Search, Sun } from 'lucide-react'
import { profile } from '../data'
import { toggleTheme, useTheme } from '../lib/theme'

const sections = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['AI projects', '#ai'],
  ['GitHub activity', '#github'],
  ['Security Lab', '#lab'],
  ['Achievements', '#achievements'],
  ['Certificates', '#certificates'],
  ['Writing', '#writing'],
  ['Contact', '#contact'],
]

export default function CommandPalette({ open, onClose }) {
  const dark = useTheme()
  const [q, setQ] = useState('')
  const [idx, setIdx] = useState(0)
  const inputRef = useRef(null)

  const items = useMemo(
    () => [
      ...sections.map(([label, href]) => ({
        label: `Go to ${label}`,
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => {
          const onHome = !/^#\/(post|admin)/.test(window.location.hash)
          if (!onHome) window.location.hash = '#/'
          setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }), onHome ? 0 : 80)
        },
      })),
      {
        label: dark ? 'Switch to light theme' : 'Switch to dark theme',
        icon: dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        run: toggleTheme,
      },
      {
        label: 'Download CV',
        icon: <Download className="h-4 w-4" />,
        run: () => window.open(profile.cv, '_blank', 'noopener'),
      },
      { label: 'Open GitHub', icon: <FileText className="h-4 w-4" />, run: () => window.open(profile.github, '_blank', 'noopener') },
      { label: 'Open LinkedIn', icon: <FileText className="h-4 w-4" />, run: () => window.open(profile.linkedin, '_blank', 'noopener') },
      { label: 'Open TryHackMe', icon: <FileText className="h-4 w-4" />, run: () => window.open(profile.tryhackme, '_blank', 'noopener') },
    ],
    [dark],
  )

  const filtered = items.filter((it) => it.label.toLowerCase().includes(q.trim().toLowerCase()))

  useEffect(() => {
    if (open) {
      setQ('')
      setIdx(0)
      setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  useEffect(() => setIdx(0), [q])

  if (!open) return null

  const choose = (it) => {
    onClose()
    it?.run()
  }

  const onKey = (e) => {
    if (e.key === 'Escape') onClose()
    else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIdx((i) => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIdx((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') choose(filtered[idx])
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-950/60 px-4 pt-[15vh] backdrop-blur-sm"
      onMouseDown={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-panel"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKey}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 dark:border-slate-700">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Type a command or search…"
            className="h-12 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
          />
          <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-600">esc</kbd>
        </div>
        <ul className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-slate-500">No results</li>}
          {filtered.map((it, i) => (
            <li key={it.label}>
              <button
                onMouseEnter={() => setIdx(i)}
                onClick={() => choose(it)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm ${
                  i === idx
                    ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {it.icon}
                <span className="flex-1">{it.label}</span>
                {i === idx && <CornerDownLeft className="h-3.5 w-3.5 opacity-60" />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>,
    document.body,
  )
}
