import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { useReducedMotion } from '../lib/hooks'

export default function Counter({ value, duration = 1.2 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setN(value)
      return undefined
    }
    const c = animate(0, value, { duration, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value, duration, reduced])

  return <span ref={ref}>{(reduced && inView ? value : n).toLocaleString()}</span>
}
