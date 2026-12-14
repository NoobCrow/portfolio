import { experience } from '../data'
import { Reveal, Section, Tag } from './ui'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="experience" title="Training, work & leadership">
      <ol className="relative space-y-10 border-l border-slate-300 pl-8 dark:border-slate-700">
        {experience.map((job, i) => (
          <li key={job.title} className="relative">
            <span className="absolute -left-[39px] top-1.5 h-3 w-3 rounded-full border-2 border-emerald-500 bg-slate-50 dark:bg-ink" />
            <Reveal delay={i * 0.05}>
              <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">{job.period}</p>
              <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">{job.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {job.org} · {job.role}
              </p>
              {job.points.length > 0 && (
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              )}
              {job.stack.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
