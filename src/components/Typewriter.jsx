import { useEffect, useState } from 'react'
import { useReducedMotion } from '../lib/hooks'

export default function Typewriter({ phrases, className = '' }) {
  const reduced = useReducedMotion()
  const [i, setI] = useState(0)
  const [len, setLen] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced) return
    const full = phrases[i]
    let t
    if (!deleting && len < full.length) t = setTimeout(() => setLen(len + 1), 55)
    else if (!deleting) t = setTimeout(() => setDeleting(true), 1600)
    else if (len > 0) t = setTimeout(() => setLen(len - 1), 28)
    else {
      setDeleting(false)
      setI((i + 1) % phrases.length)
    }
    return () => clearTimeout(t)
  }, [reduced, phrases, i, len, deleting])

  if (reduced) return <span className={className}>{phrases[0]}</span>
  return (
    <span className={className} aria-label={phrases[i]}>
      <span aria-hidden="true" className="caret">
        {phrases[i].slice(0, len)}
      </span>
    </span>
  )
}
