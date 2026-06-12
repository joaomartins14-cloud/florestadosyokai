'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { STATIONS } from '@/lib/stations'
import { useJourney } from './journey-context'

export function KanjiHud() {
  const { activeIndex, accent } = useJourney()
  const station = STATIONS[activeIndex]
  /* Yūrei is the station of silence — sound bars go quiet there. */
  const silent = station?.id === 'yurei'

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-end gap-3 md:bottom-7 md:right-7">
      {/* visual "sound" bars */}
      <div className="flex h-8 items-end gap-[3px]" aria-hidden>
        {Array.from({ length: 7 }).map((_, i) => (
          <motion.span
            key={i}
            className="w-[3px] rounded-full"
            style={{ backgroundColor: accent }}
            animate={
              silent
                ? { height: 2, opacity: 0.3 }
                : {
                    height: [4, 10 + ((i * 7) % 22), 6, 18 - ((i * 5) % 12), 4],
                    opacity: 0.85,
                  }
            }
            transition={{
              duration: 1.1 + (i % 4) * 0.25,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* morphing kanji */}
      <div className="relative h-12 min-w-[3rem] text-right">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={station?.id}
            initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -14, filter: 'blur(8px)' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="absolute inset-0 flex flex-col items-end justify-end"
          >
            <span
              className="font-serif text-3xl leading-none text-glow"
              style={{ color: accent }}
            >
              {station?.kanji}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {station?.romaji}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
