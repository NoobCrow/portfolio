import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Search } from 'lucide-react'
import { featured } from '../data'
import { Card, GitHubIcon, Section, Tag } from './ui'

function LinkPill({ href, children, code }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
    >
      {code ? <GitHubIcon className="h-3.5 w-3.5" /> : <ExternalLink className="h-3.5 w-3.5" />}
      {children}
    </a>
  )
}

const cats = ['All', ...new Set(featured.flatMap((p) => p.cats || []))]

export default function Projects() {
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return featured.filter(
      (p) =>
        (cat === 'All' || (p.cats || []).includes(cat)) &&
        (!needle || [p.name, p.desc, p.kicker, ...p.tags].join(' ').toLowerCase().includes(needle)),
    )
  }, [cat, q])

  return (
    <Section id="projects" eyebrow="projects" title="Selected work">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                cat === c
                  ? 'border-emerald-500 bg-emerald-500 text-slate-950'
                  : 'border-slate-300 text-slate-600 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-400 dark:hover:border-emerald-400 dark:hover:text-emerald-400'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="relative block sm:w-60">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search projects…"
            aria-label="Search projects"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-panel dark:text-white"
          />
        </label>
      </div>
      {shown.length === 0 && (
        <p className="py-10 text-center text-sm text-slate-500">No projects match that filter.</p>
      )}
      <motion.div layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
        {shown.map((p) => (
          <motion.div
            layout
            key={p.name}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="h-full"
          >
            <Card className="flex h-full flex-col">
              <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">{p.kicker}</p>
              <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{p.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.desc}</p>
              {p.points.length > 0 && (
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              {p.links.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2 pt-1">
                  {p.links.map((l) => (
                    <LinkPill key={l.href} href={l.href} code={l.label === 'Code'}>
                      {l.label}
                    </LinkPill>
                  ))}
                </div>
              )}
            </Card>
          </motion.div>
        ))}
        </AnimatePresence>
      </motion.div>

    </Section>
  )
}
