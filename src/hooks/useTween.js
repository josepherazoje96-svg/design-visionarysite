import { useEffect, useRef, useState } from 'react'
import { reducedMotion } from './useInView'

// il numero scorre dal valore precedente a quello nuovo, invece di saltare
export function useTween(target, ms = 600) {
  const [value, setValue] = useState(target)
  const current = useRef(target)

  useEffect(() => {
    if (reducedMotion()) {
      current.current = target
      setValue(target)
      return
    }
    const from = current.current
    const start = performance.now()
    let raf = 0
    const step = (now) => {
      const p = Math.min(1, Math.max(0, (now - start) / ms))
      current.current = from + (target - from) * (1 - Math.pow(1 - p, 3))
      setValue(current.current)
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, ms])

  return Math.round(value)
}
