import { useMemo, useState } from 'react'
import { AlertCircle, GitFork, Star, Users } from 'lucide-react'
import { hiddenRepos, profile } from '../data'
import { api } from '../lib/api'
import { useAsync } from '../lib/hooks'
import Counter from './Counter'
import { Card, GitHubIcon, Reveal, Section } from './ui'

const palette = ['#34d399', '#22d3ee', '#818cf8', '#f472b6', '#fbbf24', '#fb923c', '#94a3b8']

function ago(iso) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000
  if (!Number.isFinite(s)) return ''
  if (s < 60) return 'just now'
  const units = [['y', 31536000], ['mo', 2592000], ['d', 86400], ['h', 3600], ['m', 60]]
  const [u, base] = units.find(([, b]) => s >= b)
  return `${Math.floor(s / base)}${u} ago`
}

function Skeleton() {
  return (
    <div className="animate-pulse space-y-5" aria-busy="true" aria-label="Loading GitHub data">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-24 rounded-2xl bg-slate-200 dark:bg-slate-800/60" />
        ))}
      </div>
      <div className="h-40 rounded-2xl bg-slate-200 dark:bg-slate-800/60" />
    </div>
  )
}

export default function GitHubLive() {
  const { data, error, loading, reload } = useAsync(api.github, [])
  const [lang, setLang] = useState('All')
  const [all, setAll] = useState(false)

  const repos = useMemo(
    () => (data?.repos || []).filter((r) => !hiddenRepos.includes(r.name) && !r.fork),
    [data],
  )
  const langs = useMemo(() => ['All', ...new Set(repos.map((r) => r.language).filter(Boolean))], [repos])
  const filtered = repos.filter((r) => lang === 'All' || r.language === lang)
  const visible = all ? filtered : filtered.slice(0, 6)
  const totalLang = (data?.languages || []).reduce((n, l) => n + l.count, 0) || 1

  return (
    <Section id="github" eyebrow="github" title="Live from GitHub">
      {loading && <Skeleton />}

      {error && (
        <Card>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
            <AlertCircle className="h-5 w-5 text-amber-500" />
            <span>Couldn&apos;t load live GitHub data right now.</span>
            <button onClick={reload} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">
              Retry
            </button>
            <a href={profile.github} target="_blank" rel="noreferrer" className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">
              Open github.com/NoobCrow
            </a>
          </div>
        </Card>
      )}

      {data && (
        <div className="space-y-10">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ['Public repos', data.user.publicRepos, <GitHubIcon key="i" className="h-4 w-4" />],
              ['Stars earned', data.stars, <Star key="i" className="h-4 w-4" />],
              ['Followers', data.user.followers, <Users key="i" className="h-4 w-4" />],
              ['Languages', data.languages.length, <GitFork key="i" className="h-4 w-4" />],
            ].map(([label, value, icon], i) => (
              <Reveal key={label} delay={i * 0.05}>
                <Card className="p-5">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {icon} {label}
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
                    <Counter value={value} />
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>

          {data.languages.length > 0 && (
            <Reveal>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                Languages across repos
              </h3>
              <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" role="img" aria-label="Language breakdown">
                {data.languages.slice(0, 7).map((l, i) => (
                  <div key={l.name} title={`${l.name}: ${l.count}`} style={{ width: `${(l.count / totalLang) * 100}%`, background: palette[i] }} />
                ))}
              </div>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                {data.languages.slice(0, 7).map((l, i) => (
                  <li key={l.name} className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: palette[i] }} />
                    {l.name} <span className="text-slate-400">({l.count})</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
            <Reveal>
              <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter repositories by language">
                {langs.map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    aria-pressed={lang === l}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                      lang === l
                        ? 'border-emerald-500 bg-emerald-500 text-slate-950'
                        : 'border-slate-300 text-slate-600 hover:border-emerald-500 dark:border-slate-700 dark:text-slate-400'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {visible.map((r) => (
                  <a
                    key={r.name}
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col rounded-xl border border-slate-200 bg-white p-4 transition hover:border-emerald-400/60 dark:border-slate-800 dark:bg-panel dark:hover:border-emerald-400/40"
                  >
                    <span className="font-mono text-sm font-semibold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                      {r.name}
                    </span>
                    <span className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {r.description || 'No description yet.'}
                    </span>
                    <span className="mt-3 flex items-center gap-3 text-xs text-slate-500">
                      {r.language && <span>{r.language}</span>}
                      {r.stars > 0 && (
                        <span className="flex items-center gap-1">
                          <Star className="h-3 w-3" /> {r.stars}
                        </span>
                      )}
                      <span className="ml-auto">{ago(r.pushedAt)}</span>
                    </span>
                  </a>
                ))}
              </div>
              {filtered.length > 6 && (
                <button
                  onClick={() => setAll((a) => !a)}
                  className="mt-4 text-sm font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                >
                  {all ? 'Show fewer' : `Show all ${filtered.length}`}
                </button>
              )}
            </Reveal>

            <Reveal delay={0.1}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                Recent activity
              </h3>
              {data.activity.length === 0 ? (
                <p className="mt-3 text-sm text-slate-500">No recent public activity.</p>
              ) : (
                <ul className="mt-3 space-y-3 border-l border-slate-200 pl-4 dark:border-slate-800">
                  {data.activity.slice(0, 8).map((a, i) => (
                    <li key={i} className="relative text-sm">
                      <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-emerald-500" />
                      <p className="text-slate-700 dark:text-slate-300">
                        {a.text} <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">{a.repo}</span>
                      </p>
                      <p className="text-xs text-slate-500">{ago(a.at)}</p>
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          </div>
        </div>
      )}
    </Section>
  )
}
