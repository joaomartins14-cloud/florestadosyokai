'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { STATIONS } from '@/lib/stations'
import { useInViewActivation } from '../use-inview-activation'
import { Particles } from '../particles'

export function PortalHero() {
  const station = STATIONS[0]
  const sectionRef = useRef<HTMLElement>(null)
  const activate = useInViewActivation(0)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  /* the gate opens as you scroll */
  const gateScale = useTransform(scrollYProgress, [0, 1], [1, 6])
  const gateOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.5, 0])
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const titleOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section
      id={station.id}
      ref={(node) => {
        sectionRef.current = node
        activate.ref(node)
      }}
      aria-label="Portal Kabukimon — entrada da Floresta dos Yokai"
      className="relative h-[200vh]"
      style={{ backgroundColor: station.theme.bg }}
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        <Particles color="#c8a96e" variant="embers" count={22} />

        {/* Kabukimon gate (SVG) */}
        <motion.svg
          style={{ scale: gateScale, opacity: gateOpacity }}
          viewBox="0 0 400 400"
          className="absolute h-[80vh] w-auto"
          aria-hidden
          fill="none"
        >
          <defs>
            <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3a2a1a" />
              <stop offset="100%" stopColor="#140d07" />
            </linearGradient>
          </defs>
          {/* top beam (kabuki) */}
          <rect x="40" y="70" width="320" height="26" rx="3" fill="url(#wood)" stroke="#c8a96e" strokeWidth="1.5" />
          <rect x="60" y="50" width="280" height="16" rx="2" fill="url(#wood)" stroke="#c8a96e" strokeWidth="1" />
          {/* posts */}
          <rect x="70" y="96" width="26" height="280" fill="url(#wood)" stroke="#c8a96e" strokeWidth="1.5" />
          <rect x="304" y="96" width="26" height="280" fill="url(#wood)" stroke="#c8a96e" strokeWidth="1.5" />
          {/* cross brace */}
          <rect x="96" y="150" width="208" height="12" rx="2" fill="url(#wood)" stroke="#c8a96e" strokeWidth="1" />
        </motion.svg>

        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="relative z-10 flex flex-col items-center px-6 text-center"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.4em' }}
            transition={{ duration: 1.4 }}
            className="mb-4 font-mono text-[11px] uppercase tracking-[0.4em] text-primary md:text-xs"
          >
            Equipe Midori · Assaí — Paraná
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="text-balance font-serif text-5xl font-black leading-[1.05] text-washi md:text-8xl"
          >
            Floresta
            <br />
            dos <span className="text-primary text-glow">Yokai</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.9 }}
            className="mt-6 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground md:text-base"
          >
            Onde a mitologia japonesa encontra a Mata Atlântica. Uma trilha
            narrativa phygital em oito estações vivas. Cultivando Memória,
            Florescendo Futuro.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.4 }}
            className="mt-10 flex flex-col items-center gap-2"
          >
            <span className="font-serif text-2xl text-primary">冠木門</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              role para atravessar o portal
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="mt-2 h-10 w-px bg-primary/50"
              aria-hidden
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
