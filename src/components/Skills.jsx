import { skills } from '../data'
import { Card, Reveal, Section, Tag } from './ui'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="skills" title="Tools & techniques">
      <div className="grid gap-5 md:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.06} className="h-full">
            <Card className="h-full">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
