'use client'

import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useInViewActivation } from './use-inview-activation'
import type { Station } from '@/lib/stations'

type Props = {
  station: Station
  children: ReactNode
  /* optional background layer rendered behind content (canvases, filters) */
  backdrop?: ReactNode
}

/* A single station with "Ancestral Depth" z-axis parallax:
   the active section scales up and fades as you pass through it,
   the next one rises from below. */
export function DepthStation({ station, children, backdrop }: Props) {
  const sectionRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const activate = useInViewActivation(station.index)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduce ? [1, 1, 1] : [0.82, 1, 1.9],
  )
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.82, 1],
    [0, 1, 1, 0],
  )
  const blur = useTransform(
    scrollYProgress,
    [0, 0.15, 0.82, 1],
    reduce ? ['0px', '0px', '0px', '0px'] : ['12px', '0px', '0px', '14px'],
  )
  const filter = useTransform(blur, (b) => `blur(${b})`)

  return (
    <section
      id={station.id}
      ref={(node) => {
        sectionRef.current = node
        activate.ref(node)
      }}
      aria-label={`Estação ${station.romaji} — ${station.role}`}
      className="relative h-[160vh]"
      style={{ backgroundColor: station.theme.bg }}
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {backdrop}
        <motion.div
          style={{ scale, opacity, filter }}
          className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-12"
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
