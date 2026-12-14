import { ArrowRight } from 'lucide-react'
import { Card, Reveal, Section, Tag } from './ui'

export const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

// Shown only when there are published posts.
export default function Writing({ posts }) {
  if (!posts || posts.length === 0) return null
  return (
    <Section id="writing" eyebrow="writing" title="Write-ups">
      <div className="grid gap-5 md:grid-cols-2">
        {posts.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.07} className="h-full">
            <a href={`#/post/${p.slug}`} className="block h-full">
              <Card className="flex h-full flex-col">
                <p className="font-mono text-xs text-slate-500">{fmtDate(p.createdAt)}</p>
                <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.summary}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {p.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                  <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Card>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
