import { profile, stats } from '../data'
import { Reveal, Section } from './ui'

export default function About() {
  return (
    <Section id="about" eyebrow="about" title="Career summary">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <p className="text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
            {profile.summary}
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-panel">
                <p className="text-xl font-bold leading-tight text-emerald-600 sm:text-2xl dark:text-emerald-400">
                  {s.value}
                </p>
                <p className="mt-2 text-xs leading-snug text-slate-500 dark:text-slate-400">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
