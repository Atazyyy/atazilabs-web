import { useEffect, useRef, type ReactNode } from 'react'

/** Bungkus elemen supaya muncul halus saat masuk layar (sekali saja). */
export function Muncul({ children, jeda = 0, className = '' }: { children: ReactNode; jeda?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('terlihat')
          obs.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} className={`muncul ${className}`} style={{ transitionDelay: `${jeda}ms` }}>
      {children}
    </div>
  )
}
