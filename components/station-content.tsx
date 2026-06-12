'use client'

import { motion } from 'framer-motion'
import type { Station } from '@/lib/stations'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.12, duration: 0.7, ease: 'easeOut' },
  }),
}

export function StationHeader({ station }: { station: Station }) {
  const { accent } = station.theme
  return (
    <div className="flex flex-col gap-3">
      <motion.span
        variants={fadeUp}
        custom={0}
        className="font-mono text-xs uppercase tracking-[0.35em]"
        style={{ color: accent }}
      >
        Estação {String(station.index).padStart(2, '0')} · {station.element}
      </motion.span>
      <motion.h2
        variants={fadeUp}
        custom={1}
        className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-balance font-serif text-4xl font-bold leading-tight md:text-6xl"
        style={{ color: station.theme.text }}
      >
        <span style={{ color: accent }} className="text-glow">
          {station.kanji}
        </span>
        <span>{station.name}</span>
      </motion.h2>
      <motion.p
        variants={fadeUp}
        custom={2}
        className="font-serif text-lg italic md:text-2xl"
        style={{ color: `${station.theme.text}cc` }}
      >
        {station.role}
      </motion.p>
    </div>
  )
}

type LoreField = 'folclore' | 'emAssai' | 'design'

const LABELS: Record<LoreField, string> = {
  folclore: 'Folclore',
  emAssai: 'Em Assaí',
  design: 'Design & Tecnologia',
}

export function LoreCard({
  station,
  field,
  index = 0,
}: {
  station: Station
  field: LoreField
  index?: number
}) {
  const { accent } = station.theme
  return (
    <motion.div
      variants={fadeUp}
      custom={3 + index}
      data-cursor-hover
      className="group rounded-xl border p-5 backdrop-blur-md transition-colors duration-500"
      style={{
        borderColor: `${accent}33`,
        backgroundColor: `${station.theme.bg}aa`,
      }}
    >
      <h3
        className="mb-2 font-mono text-[11px] uppercase tracking-[0.25em]"
        style={{ color: accent }}
      >
        {LABELS[field]}
      </h3>
      <p
        className="text-sm leading-relaxed md:text-[15px]"
        style={{ color: `${station.theme.text}d9` }}
      >
        {station[field]}
      </p>
    </motion.div>
  )
}

export const loreContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
