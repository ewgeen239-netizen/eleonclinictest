import { useEffect, useRef, useState } from 'react'
import { cx } from './utils'

/* Odsłanianie przy przewijaniu. Jedno IntersectionObserver na element,
   odpinane po pierwszym wejściu — żadnych nasłuchów na scroll. */
export function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08, ...options }
    )
    io.observe(el)

    // Bezpiecznik: w karcie w tle obserwator może nie wystartować.
    // Treść nigdy nie zostaje niewidoczna dłużej niż chwilę.
    const fallback = window.setTimeout(() => setInView(true), 1600)

    return () => {
      io.disconnect()
      window.clearTimeout(fallback)
    }
  }, [])

  return [ref, inView]
}

export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={cx('reveal', inView && 'is-in', className)}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* Licznik „na żywo” w panelu — startuje dopiero, gdy kafel wejdzie w kadr. */
export function useCountUp(target, { duration = 900, start = true } = {}) {
  const [value, setValue] = useState(0)
  const raf = useRef(0)

  useEffect(() => {
    if (!start) return
    const numeric = Number(target)
    if (Number.isNaN(numeric)) {
      setValue(target)
      return
    }
    if (typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(numeric)
      return
    }
    const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(numeric * eased))
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [target, duration, start])

  return value
}

export function CountUp({ value, className = '' }) {
  const [ref, inView] = useInView()
  const shown = useCountUp(value, { start: inView })
  return (
    <span ref={ref} className={className}>
      {shown}
    </span>
  )
}
