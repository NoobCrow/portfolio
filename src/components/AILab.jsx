import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BrainCircuit, ExternalLink, TriangleAlert } from 'lucide-react'
import { aiLab } from '../data'
import { GitHubIcon, Reveal, Section, Tag } from './ui'

export default function AILab() {
  const [i, setI] = useState(0)
  const p = aiLab.projects[i]

  return (
    <Section id="ai" eyebrow="ai / ml" title="AI training projects">
      <Reveal>
        <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">{aiLab.intro}</p>
      </Reveal>

      <Reveal className="mt-10">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,17rem)_1fr]">
          <div
            role="tablist"
            aria-label="AI projects"
            className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {aiLab.projects.map((proj, idx) => (
              <button
                key={proj.name}
                role="tab"
                aria-selected={idx === i}
                onClick={() => setI(idx)}
                className={`min-w-[12rem] rounded-xl border p-4 text-left transition lg:min-w-0 ${
                  idx === i
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-200 bg-white hover:border-emerald-400/60 dark:border-slate-800 dark:bg-panel'
                }`}
              >
                <span className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <BrainCircuit className="h-4 w-4 text-emerald-500" /> {proj.name}
                </span>
                <span className="mt-1 block font-mono text-xs text-slate-500 dark:text-slate-400">{proj.kicker}</span>
              </button>
            ))}
          </div>

          <div className="min-h-[26rem] rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-panel dark:shadow-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={p.name}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">{p.kicker}</p>
                    <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{p.name}</h3>
                  </div>
                  <div className="text-right">
                    <p className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-3xl font-extrabold text-transparent">
                      {p.metric}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{p.metricLabel}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.task}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.models.map((m) => (
                    <span
                      key={m}
                      className="rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                <ol className="mt-6 space-y-4 border-l border-slate-200 pl-5 dark:border-slate-700">
                  {p.steps.map(([label, text], idx) => (
                    <motion.li
                      key={label}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 * idx, duration: 0.25 }}
                      className="relative"
                    >
                      <span className="absolute -left-[26px] top-1 flex h-3 w-3 items-center justify-center rounded-full bg-emerald-500" />
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                        {label}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{text}</p>
                    </motion.li>
                  ))}
                </ol>

                <div className="mt-6 flex gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-slate-700 dark:text-slate-300">
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <p>{p.note}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {p.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>

                {p.links && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
                      >
                        {l.label === 'Code' ? <GitHubIcon className="h-3.5 w-3.5" /> : <ExternalLink className="h-3.5 w-3.5" />}
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
