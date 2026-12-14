import { ExternalLink, Flag, Terminal } from 'lucide-react'
import { profile, securityLab } from '../data'
import { Card, Reveal, Section } from './ui'

export default function SecurityLab() {
  return (
    <Section id="lab" eyebrow="security lab" title="Hands-on practice">
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal className="h-full">
          <Card className="h-full">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
                <Terminal className="h-5 w-5 text-emerald-500" /> TryHackMe
              </h3>
              <a
                href={profile.tryhackme}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
              >
                Profile <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
              Top 30% global · Bronze league · Pre Security path in progress
            </p>
            <dl className="mt-5 space-y-4 text-sm">
              {securityLab.tryhackme.map((r) => (
                <div key={r.title}>
                  <dt className="font-semibold text-slate-900 dark:text-slate-100">{r.title}</dt>
                  <dd className="mt-0.5 leading-relaxed text-slate-600 dark:text-slate-400">{r.text}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </Reveal>

        <Reveal delay={0.08} className="h-full">
          <Card className="h-full">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
              <Flag className="h-5 w-5 text-emerald-500" /> PortSwigger Web Security Academy
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Labs solved for every module of the Ostad track, each documented with screenshots and
              write-ups.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              {securityLab.portswigger.map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-300">
              All testing was done in authorized labs and self-hosted environments only.
            </p>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
