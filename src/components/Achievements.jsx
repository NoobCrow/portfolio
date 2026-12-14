import { Trophy } from 'lucide-react'
import { achievements } from '../data'
import { Card, Reveal, Section } from './ui'

export default function Achievements() {
  return (
    <Section id="achievements" eyebrow="achievements" title="Competitions & recognition">
      <div className="grid gap-5 sm:grid-cols-2">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={(i % 2) * 0.07} className="h-full">
            <Card className="h-full">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 rounded-lg bg-emerald-500/10 p-2 text-emerald-600 dark:text-emerald-400">
                  <Trophy className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">{a.date}</p>
                  <h3 className="mt-0.5 font-semibold text-slate-900 dark:text-white">{a.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{a.text}</p>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
