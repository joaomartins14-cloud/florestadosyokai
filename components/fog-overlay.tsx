'use client'

import { motion } from 'framer-motion'
import { useJourney } from './journey-context'

/* Dynamic forest fog: animated gradient tinted by the active station's accent. */
export function FogOverlay() {
  const { accent } = useJourney()

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-40"
        animate={{
          background: [
            `radial-gradient(120% 80% at 20% 0%, ${accent}14 0%, transparent 55%)`,
            `radial-gradient(120% 80% at 80% 100%, ${accent}14 0%, transparent 55%)`,
            `radial-gradient(120% 80% at 20% 0%, ${accent}14 0%, transparent 55%)`,
          ],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* drifting low fog at the base of the viewport */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-1/3"
        style={{
          background:
            'linear-gradient(to top, rgba(13,27,15,0.55), transparent)',
        }}
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="grain-overlay" aria-hidden />
    </>
  )
}
