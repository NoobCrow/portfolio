import { Quote } from 'lucide-react'
import { testimonials } from '../data'
import { Card, Reveal, Section } from './ui'

// Hidden until you add real recommendations to `testimonials` in src/data.js.
export default function Testimonials() {
  if (!testimonials.length) return null
  return (
    <Section id="testimonials" eyebrow="testimonials" title="What people say">
      <div className="grid gap-5 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={(i % 2) * 0.07} className="h-full">
            <Card className="flex h-full flex-col">
              <Quote className="h-6 w-6 text-emerald-500/60" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {t.quote}
              </blockquote>
              <figcaption className="mt-4">
                <p className="font-semibold text-slate-900 dark:text-white">{t.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.role}</p>
              </figcaption>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
