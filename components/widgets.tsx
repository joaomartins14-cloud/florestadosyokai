'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

/* KODAMA — Sensor de Vitalidade pulsante */
export function VitalityWidget({ color }: { color: string }) {
  const [vitality, setVitality] = useState(82)
  useEffect(() => {
    const id = setInterval(
      () => setVitality(70 + Math.round(Math.random() * 28)),
      2600,
    )
    return () => clearInterval(id)
  }, [])

  return (
    <div
      data-cursor-hover
      className="w-full max-w-xs rounded-xl border p-5 backdrop-blur-md"
      style={{ borderColor: `${color}44`, backgroundColor: '#0a1f1299' }}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color }}>
          Sensor de Vitalidade
        </span>
        <motion.span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: color }}
          animate={{ opacity: [1, 0.3, 1], scale: [1, 1.4, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      </div>
      <div className="flex items-end gap-2">
        <span className="font-serif text-4xl font-bold" style={{ color }}>
          {vitality}%
        </span>
        <span className="mb-1 text-xs text-muted-foreground">umidade do solo</span>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          animate={{ width: `${vitality}%` }}
          transition={{ duration: 1.2 }}
        />
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
        Quando a árvore entra em estresse, o eco da escultura silencia.
      </p>
    </div>
  )
}

/* KAPPA — Pluviômetro que enche com o scroll/interação */
export function PluviometerWidget({ color }: { color: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [level, setLevel] = useState(64)
  useEffect(() => {
    const id = setInterval(
      () => setLevel(40 + Math.round(Math.random() * 55)),
      3000,
    )
    return () => clearInterval(id)
  }, [])
  return (
    <div
      ref={ref}
      data-cursor-hover
      className="flex w-full max-w-xs items-center gap-5 rounded-xl border p-5 backdrop-blur-md"
      style={{ borderColor: `${color}44`, backgroundColor: '#08171f99' }}
    >
      <div className="relative h-32 w-12 overflow-hidden rounded-full border" style={{ borderColor: `${color}66` }}>
        <motion.div
          className="absolute inset-x-0 bottom-0"
          style={{ backgroundColor: color }}
          animate={{ height: `${level}%` }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute inset-x-0"
          style={{ bottom: `${level}%`, height: 6, backgroundColor: `${color}aa` }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
      <div>
        <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color }}>
          Prato do Kappa
        </span>
        <p className="font-serif text-3xl font-bold" style={{ color }}>{level}%</p>
        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
          Quando o prato esvazia, a floresta pede água.
        </p>
      </div>
    </div>
  )
}

/* TANUKI — As oito virtudes, botões morphing */
const VIRTUES = [
  'Proteção',
  'Prudência',
  'Coragem',
  'Prosperidade',
  'Confiança',
  'Cortesia',
  'Serenidade',
  'Sorte',
]
export function ProsperityWidget({ color }: { color: string }) {
  const [active, setActive] = useState(0)
  return (
    <div
      className="w-full max-w-sm rounded-xl border p-5 backdrop-blur-md"
      style={{ borderColor: `${color}44`, backgroundColor: '#1f140899' }}
    >
      <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color }}>
        As Oito Virtudes
      </span>
      <div className="mt-3 flex flex-wrap gap-2">
        {VIRTUES.map((v, i) => (
          <motion.button
            key={v}
            type="button"
            data-cursor-hover
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            layout
            className="rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
            style={{
              borderColor: active === i ? color : `${color}33`,
              backgroundColor: active === i ? color : 'transparent',
              color: active === i ? '#1f1408' : `${color}cc`,
              borderRadius: active === i ? 8 : 999,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            {v}
          </motion.button>
        ))}
      </div>
    </div>
  )
}

/* TENGU — Radar/scanner que segue o cursor */
export function RadarWidget({ color }: { color: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [angle, setAngle] = useState(0)
  useEffect(() => {
    let frame = 0
    const loop = () => {
      setAngle((a) => (a + 1.4) % 360)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [])
  return (
    <div
      ref={wrapRef}
      data-cursor-hover
      className="relative h-52 w-52 rounded-full border backdrop-blur-md"
      style={{ borderColor: `${color}66`, backgroundColor: '#0a101899' }}
    >
      {[0.33, 0.66, 1].map((r) => (
        <div
          key={r}
          className="absolute rounded-full border"
          style={{
            inset: `${(1 - r) * 50}%`,
            borderColor: `${color}33`,
          }}
        />
      ))}
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2" style={{ backgroundColor: `${color}33` }} />
      <div className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2" style={{ backgroundColor: `${color}33` }} />
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `conic-gradient(from ${angle}deg, ${color}55 0deg, transparent 40deg)`,
        }}
      />
      <motion.span
        className="absolute h-2 w-2 rounded-full"
        style={{
          top: '32%',
          left: '60%',
          backgroundColor: color,
          boxShadow: `0 0 10px 2px ${color}`,
        }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      />
      <span
        className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-widest"
        style={{ color }}
      >
        O Tengu vê tudo
      </span>
    </div>
  )
}
