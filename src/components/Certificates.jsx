import { Award, ExternalLink } from 'lucide-react'
import { certificates } from '../data'
import { Card, Reveal, Section } from './ui'

export default function Certificates() {
  return (
    <Section id="certificates" eyebrow="certificates" title="Training & certificates">
      <div className="grid gap-5 sm:grid-cols-2">
        {certificates.map((c, i) => (
          <Reveal key={c.title} delay={(i % 2) * 0.07} className="h-full">
            <Card className="flex h-full flex-col">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 rounded-lg bg-emerald-500/10 p-2 text-emerald-600 dark:text-emerald-400">
                  <Award className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">{c.date}</p>
                  <h3 className="mt-0.5 font-semibold text-slate-900 dark:text-white">{c.title}</h3>
                  <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">{c.issuer}</p>
                  {c.note && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{c.note}</p>
                  )}
                  {c.file && (
                    <a
                      href={`/certs/${encodeURIComponent(c.file)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> View certificate
                    </a>
                  )}
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
