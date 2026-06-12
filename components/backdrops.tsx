'use client'

import { motion } from 'framer-motion'

/* KAPPA — water turbulence via SVG feTurbulence displacement */
export function WaterBackdrop({ color }: { color: string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg className="absolute inset-0 h-full w-full opacity-30">
        <defs>
          <filter id="kappa-water">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.04"
              numOctaves="2"
              seed="7"
            >
              <animate
                attributeName="baseFrequency"
                dur="20s"
                values="0.012 0.04;0.02 0.06;0.012 0.04"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" scale="40" />
          </filter>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={color}
          filter="url(#kappa-water)"
          opacity="0.25"
        />
      </svg>
      {/* caustic shimmer lines */}
      {[20, 45, 70].map((top) => (
        <motion.div
          key={top}
          className="absolute h-px w-full"
          style={{ top: `${top}%`, backgroundColor: `${color}55` }}
          animate={{ opacity: [0.1, 0.5, 0.1], scaleY: [1, 2, 1] }}
          transition={{ duration: 4 + top / 20, repeat: Infinity }}
        />
      ))}
    </div>
  )
}

/* AMABIE — animated mesh gradient of healing color */
export function MeshBackdrop({ color }: { color: string }) {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      animate={{
        background: [
          `radial-gradient(50% 50% at 25% 30%, ${color}33, transparent 60%), radial-gradient(45% 45% at 80% 70%, ${color}22, transparent 60%)`,
          `radial-gradient(50% 50% at 70% 35%, ${color}33, transparent 60%), radial-gradient(45% 45% at 25% 75%, ${color}22, transparent 60%)`,
          `radial-gradient(50% 50% at 25% 30%, ${color}33, transparent 60%), radial-gradient(45% 45% at 80% 70%, ${color}22, transparent 60%)`,
        ],
      }}
      transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

/* TSUKUMOGAMI — glitch / distortion scanlines */
export function GlitchBackdrop({ color }: { color: string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, ${color}22 0px, transparent 1px, transparent 3px, ${color}11 4px)`,
        }}
      />
      {[12, 38, 55, 78, 90].map((top, i) => (
        <motion.div
          key={top}
          className="absolute h-[2px] w-full"
          style={{ top: `${top}%`, backgroundColor: color, opacity: 0.4 }}
          animate={{
            x: ['-100%', '100%'],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 1.2 + i * 0.4,
            repeat: Infinity,
            repeatDelay: i * 0.6,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}
