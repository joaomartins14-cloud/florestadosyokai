'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { STATIONS } from '@/lib/stations'
import { useInViewActivation } from '../use-inview-activation'
import { Particles } from '../particles'

const DECADES = [
  { year: '1930s', label: 'A chegada da BRATAC' },
  { year: '1940s', label: 'Guerra e resistência' },
  { year: '1950s', label: 'As primeiras colheitas' },
  { year: '1960s', label: 'A cooperativa cresce' },
  { year: '1970s', label: 'Festas e tradições' },
  { year: '1980s', label: 'A segunda geração' },
  { year: '1990s', label: 'Memória e cultura' },
  { year: '2000s', label: 'Novos caminhos' },
  { year: '2010s', label: 'Nove décadas de história' },
]

/* KITSUNE — a estação horizontal: o scroll vertical move a tela na horizontal,
   revelando as nove caudas / cine-containers em sépia. */
export function KitsuneStation() {
  const station = STATIONS[4]
  const sectionRef = useRef<HTMLElement>(null)
  const activate = useInViewActivation(4)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const x = useTransform(scrollYProgress, [0.05, 0.95], ['2%', '-200%'])
  const { accent } = station.theme

  return (
    <section
      id={station.id}
      ref={(node) => {
        sectionRef.current = node
        activate.ref(node)
      }}
      aria-label="Estação Kitsune — Cine-containers das nove décadas"
      className="relative h-[420vh]"
      style={{ backgroundColor: station.theme.bg }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <Particles color={accent} variant="embers" count={18} />

        <div className="relative z-10 mb-8 px-6 md:px-12">
          <span
            className="font-mono text-xs uppercase tracking-[0.35em]"
            style={{ color: accent }}
          >
            Estação 04 · {station.element}
          </span>
          <h2
            className="mt-2 flex items-baseline gap-4 font-serif text-4xl font-bold md:text-6xl"
            style={{ color: station.theme.text }}
          >
            <span style={{ color: accent }} className="text-glow">
              {station.kanji}
            </span>
            {station.name}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            {station.emAssai}
          </p>
        </div>

        <motion.div style={{ x }} className="flex gap-6 px-6 will-change-transform md:gap-8 md:px-12">
          {DECADES.map((d, i) => (
            <article
              key={d.year}
              data-cursor-hover
              className="relative flex h-[52vh] w-[72vw] flex-shrink-0 flex-col justify-between overflow-hidden rounded-xl border p-6 sm:w-[44vw] md:w-[30vw]"
              style={{
                borderColor: `${accent}40`,
                background: `linear-gradient(150deg, ${station.theme.bg}, #241606)`,
              }}
            >
              {/* tail of light */}
              <div
                aria-hidden
                className="absolute -right-10 top-0 h-full w-24 opacity-40 blur-2xl"
                style={{ backgroundColor: accent }}
              />
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Cauda {i + 1} / 9
                </span>
                <span
                  className="font-serif text-lg"
                  style={{ color: accent }}
                >
                  尾
                </span>
              </div>
              {/* sepia frame */}
              <div
                className="my-4 flex flex-1 items-center justify-center rounded-lg"
                style={{
                  background:
                    'linear-gradient(135deg, #2a1c0e, #16100a)',
                  filter: 'sepia(0.5)',
                }}
              >
                <span className="font-serif text-6xl font-black" style={{ color: `${accent}cc` }}>
                  {d.year}
                </span>
              </div>
              <p
                className="font-serif text-xl"
                style={{ color: station.theme.text }}
              >
                {d.label}
              </p>
            </article>
          ))}
        </motion.div>

        <p className="relative z-10 mt-6 px-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:px-12">
          role para atravessar as nove décadas →
        </p>
      </div>
    </section>
  )
}
