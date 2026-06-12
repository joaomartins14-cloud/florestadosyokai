'use client'

import { useCallback, useEffect, useRef } from 'react'
import { useJourney } from './journey-context'

/* Marks a station active in the shared journey state when it is
   centered in the viewport (Intersection Observer). */
export function useInViewActivation(index: number) {
  const { setActiveIndex } = useJourney()
  const elRef = useRef<Element | null>(null)

  const ref = useCallback((node: Element | null) => {
    elRef.current = node
  }, [])

  useEffect(() => {
    const node = elRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            setActiveIndex(index)
          }
        }
      },
      { threshold: [0.5], rootMargin: '-20% 0px -20% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [index, setActiveIndex])

  return { ref }
}
