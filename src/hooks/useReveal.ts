import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Reveals an element as it enters the viewport using GSAP + ScrollTrigger.
 * Honours reduced motion and cleans up on unmount / route change.
 */
export function useReveal<T extends HTMLElement>(options?: {
  delay?: number
  y?: number
  duration?: number
  start?: string
}) {
  const ref = useRef<T>(null)
  const { delay = 0, y = 42, duration = 1.05, start = 'top 88%' } = options ?? {}

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      /* Opacity only — never `autoAlpha`. `autoAlpha` sets
         visibility:hidden, which removes the element from the
         accessibility tree until it is scrolled into view. Keeping the
         element exposed means keyboard focus and screen readers always
         reach it (focusing it fires the ScrollTrigger reveal). */
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start, once: true },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [delay, y, duration, start])

  return ref
}
