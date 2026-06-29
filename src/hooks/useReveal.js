import { useEffect, useRef, useState } from 'react'

/**
 * useReveal — tracks whether an element is in the viewport's focus zone.
 * Sections fade + lift in when they enter and fade back out when they
 * leave, so only the section in focus is fully opaque.
 *
 * Returns [ref, isActive]. Respects prefers-reduced-motion by staying
 * permanently active (no fading) for users who opt out.
 */
export default function useReveal({ once = false, ...ioOptions } = {}) {
  const ref = useRef(null)
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [active, setActive] = useState(reduceMotion)

  useEffect(() => {
    if (reduceMotion) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setActive(false)
        }
      },
      {
        rootMargin: '-20% 0px -20% 0px',
        threshold: 0.01,
        ...ioOptions,
      },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [reduceMotion])

  return [ref, active]
}
