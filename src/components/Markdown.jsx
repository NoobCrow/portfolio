import { Fragment } from 'react'

// Tiny, safe markdown renderer: fenced code, ## / ### headings, - lists, paragraphs, `code`, **bold**.
// It never injects raw HTML, so post bodies cannot run scripts.

function inline(text) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
  return parts.map((p, i) => {
    if (p.startsWith('`') && p.endsWith('`') && p.length > 2)
      return (
        <code key={i} className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[0.85em] text-emerald-700 dark:bg-slate-800 dark:text-emerald-300">
          {p.slice(1, -1)}
        </code>
      )
    if (p.startsWith('**') && p.endsWith('**') && p.length > 4)
      return (
        <strong key={i} className="font-semibold text-slate-900 dark:text-white">
          {p.slice(2, -2)}
        </strong>
      )
    return <Fragment key={i}>{p}</Fragment>
  })
}

export function parse(src) {
  const lines = src.replace(/\r\n/g, '\n').split('\n')
  const blocks = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (line.startsWith('```')) {
      const buf = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++])
      i++
      blocks.push({ t: 'code', v: buf.join('\n') })
    } else if (/^#{2,3}\s/.test(line)) {
      blocks.push({ t: line.startsWith('###') ? 'h3' : 'h2', v: line.replace(/^#{2,3}\s+/, '') })
      i++
    } else if (/^\s*-\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^\s*-\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*-\s+/, ''))
      blocks.push({ t: 'ul', v: items })
    } else if (!line.trim()) {
      i++
    } else {
      const buf = []
      while (i < lines.length && lines[i].trim() && !/^(```|#{2,3}\s|\s*-\s+)/.test(lines[i])) buf.push(lines[i++])
      blocks.push({ t: 'p', v: buf.join(' ') })
    }
  }
  return blocks
}

export default function Markdown({ source }) {
  return (
    <div className="space-y-5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
      {parse(source).map((b, i) => {
        if (b.t === 'h2') return <h2 key={i} className="pt-4 text-2xl font-bold text-slate-900 dark:text-white">{inline(b.v)}</h2>
        if (b.t === 'h3') return <h3 key={i} className="pt-2 text-lg font-semibold text-slate-900 dark:text-white">{inline(b.v)}</h3>
        if (b.t === 'ul')
          return (
            <ul key={i} className="list-disc space-y-1.5 pl-6 marker:text-emerald-500">
              {b.v.map((it, j) => (
                <li key={j}>{inline(it)}</li>
              ))}
            </ul>
          )
        if (b.t === 'code')
          return (
            <pre key={i} className="overflow-x-auto rounded-xl border border-slate-700/60 bg-slate-900 p-4 font-mono text-[13px] leading-relaxed text-slate-200">
              <code>{b.v}</code>
            </pre>
          )
        return <p key={i}>{inline(b.v)}</p>
      })}
    </div>
  )
}
