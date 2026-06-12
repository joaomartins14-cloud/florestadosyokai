'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { STATIONS } from '@/lib/stations'
import { useInViewActivation } from '../use-inview-activation'

/* YŪREI — O Silêncio. Branco etéreo, lanternas de Obon,
   o texto se desintegra ao scrollar. */
export function YureiStation() {
  const station = STATIONS[8]
  const sectionRef = useRef<HTMLElement>(null)
  const activate = useInViewActivation(8)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const disperse = useTransform(scrollYProgress, [0.4, 0.85], [0, 1])
  const textBlur = useTransform(disperse, (d) => `blur(${d * 10}px)`)
  const textOpacity = useTransform(scrollYProgress, [0.4, 0.5, 0.8, 0.95], [0, 1, 1, 0])
  const { accent } = station.theme

  return (
    <section
      id={station.id}
      ref={(node) => {
        sectionRef.current = node
        activate.ref(node)
      }}
      aria-label="Estação Yūrei — o silêncio dos ancestrais"
      className="relative h-[180vh]"
      style={{
        background: `linear-gradient(180deg, ${station.theme.bg} 0%, #2c2e30 50%, ${station.theme.bg} 100%)`,
      }}
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6">
        {/* floating Obon lanterns */}
        {[15, 35, 62, 80, 48].map((left, i) => (
          <motion.div
            key={left}
            aria-hidden
            className="absolute h-10 w-7 rounded-sm"
            style={{
              left: `${left}%`,
              backgroundColor: `${accent}`,
              opacity: 0.5,
              boxShadow: `0 0 26px 6px ${accent}aa`,
            }}
            initial={{ y: '90vh' }}
            animate={{ y: ['90vh', '-20vh'] }}
            transition={{
              duration: 16 + i * 3,
              repeat: Infinity,
              delay: i * 2.5,
              ease: 'easeInOut',
            }}
          />
        ))}

        <motion.div
          style={{ opacity: textOpacity, filter: textBlur }}
          className="relative z-10 flex max-w-3xl flex-col items-center text-center"
        >
          {station.image && (
            <Image
              src={station.image || '/placeholder.svg'}
              alt="Escultura do Yokai Yūrei"
              width={200}
              height={200}
              className="mb-6 h-auto w-32 opacity-80"
            />
          )}
          <span className="font-serif text-5xl text-glow md:text-7xl" style={{ color: accent }}>
            {station.kanji}
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold md:text-5xl" style={{ color: station.theme.text }}>
            {station.name} — {station.role}
          </h2>
          <p className="mt-6 text-pretty font-serif text-lg italic leading-relaxed md:text-2xl" style={{ color: `${station.theme.text}cc` }}>
            {station.emAssai}
          </p>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground">
            {station.design}
          </p>
          <span className="mt-8 font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
            — silêncio —
          </span>
        </motion.div>
      </div>
    </section>
  )
}
