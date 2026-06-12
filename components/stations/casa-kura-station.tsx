'use client'

import { useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { STATIONS } from '@/lib/stations'
import { useInViewActivation } from '../use-inview-activation'

type Confetto = { id: number; x: number; delay: number; rot: number; dur: number }

export function CasaKuraStation() {
  const station = STATIONS[9]
  const activate = useInViewActivation(9)
  const [confetti, setConfetti] = useState<Confetto[]>([])
  const [reserved, setReserved] = useState(false)
  const { accent } = station.theme

  const celebrate = useCallback(() => {
    const batch: Confetto[] = Array.from({ length: 60 }).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      delay: Math.random() * 0.4,
      rot: Math.random() * 360,
      dur: 1.6 + Math.random() * 1.4,
    }))
    setConfetti(batch)
    setReserved(true)
    setTimeout(() => setConfetti([]), 3200)
  }, [])

  return (
    <section
      id={station.id}
      ref={activate.ref}
      aria-label="Casa de Chá Amabie e Kura do Tengu"
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: station.theme.bg }}
    >
      {/* confetti layer */}
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        <AnimatePresence>
          {confetti.map((c) => (
            <motion.span
              key={c.id}
              className="absolute top-0 h-2 w-2"
              style={{ left: `${c.x}%`, backgroundColor: accent }}
              initial={{ y: -20, opacity: 1, rotate: c.rot }}
              animate={{ y: '100vh', opacity: [1, 1, 0], rotate: c.rot + 360 }}
              exit={{ opacity: 0 }}
              transition={{ duration: c.dur, delay: c.delay, ease: 'easeIn' }}
            />
          ))}
        </AnimatePresence>
      </div>

      <div className="grid min-h-screen md:grid-cols-2">
        {/* LEFT — Shou Sugi Ban, dark exterior */}
        <div
          className="relative flex flex-col justify-center gap-5 p-8 md:p-16"
          style={{
            background:
              'repeating-linear-gradient(180deg, #0a0805, #0a0805 6px, #120d08 6px, #120d08 12px)',
          }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em]" style={{ color: accent }}>
            Kura do Tengu · O Armazém
          </span>
          <h3 className="font-serif text-3xl font-bold text-washi md:text-4xl">
            O cofre dos tesouros culturais de Assaí
          </h3>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {station.emAssai}
          </p>
          <ul className="flex flex-col gap-2 text-sm text-washi/80">
            <li>· Café de produtores locais & chás da Horta Amabie</li>
            <li>· Souvenirs dos Yokai em cerâmica e linóleo</li>
            <li>· Guia ilustrado e receitas nipo-paranaenses</li>
          </ul>
        </div>

        {/* RIGHT — luminous gold interior */}
        <div
          className="relative flex flex-col justify-center gap-5 p-8 md:p-16"
          style={{
            background:
              'radial-gradient(120% 100% at 70% 30%, #2a2010 0%, #1a1308 60%, #0d1b0f 100%)',
          }}
        >
          {/* Satori no Mado — the round zen window */}
          <motion.div
            aria-hidden
            className="absolute right-6 top-6 h-28 w-28 rounded-full border md:right-12 md:top-12 md:h-40 md:w-40"
            style={{
              borderColor: `${accent}55`,
              background: `radial-gradient(circle, ${accent}33, transparent 70%)`,
            }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          <span className="font-serif text-3xl" style={{ color: accent }}>
            {station.kanji}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.3em]" style={{ color: accent }}>
            Casa de Chá Amabie
          </span>
          <h3 className="font-serif text-3xl font-bold text-washi md:text-5xl">
            {station.romaji}
            <span className="mt-2 block font-sans text-base font-normal italic text-muted-foreground">
              {station.role}
            </span>
          </h3>
          <p className="max-w-sm text-sm leading-relaxed text-washi/80">
            {station.folclore}
          </p>

          <button
            type="button"
            data-cursor-hover
            onClick={celebrate}
            className="mt-2 w-fit rounded-full px-7 py-3 font-medium transition-transform hover:scale-105 active:scale-95"
            style={{ backgroundColor: accent, color: station.theme.bg }}
          >
            {reserved ? 'Mesa reservada — Ichi-go Ichi-e' : 'Reservar uma mesa'}
          </button>
        </div>
      </div>

      {/* footer / signature */}
      <footer
        className="relative z-10 flex flex-col items-center gap-3 border-t px-6 py-12 text-center"
        style={{ borderColor: `${accent}22` }}
      >
        <span className="font-serif text-2xl" style={{ color: accent }}>
          一期一会
        </span>
        <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
          A Floresta dos Yokai não é um parque. É uma declaração: de que uma
          cidade pequena pode ser grande em identidade; de que a natureza e a
          cultura não são concorrentes, mas parceiras inseparáveis.
        </p>
        <span className="mt-2 font-mono text-[11px] uppercase tracking-[0.3em] text-washi/70">
          Equipe Minori — Cultivando Memória, Florescendo Futuro
        </span>
      </footer>
    </section>
  )
}
