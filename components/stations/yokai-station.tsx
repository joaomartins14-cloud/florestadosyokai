'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import type { Station } from '@/lib/stations'
import { DepthStation } from '../depth-station'
import { Particles } from '../particles'
import {
  StationHeader,
  LoreCard,
  loreContainer,
} from '../station-content'
import type { ReactNode } from 'react'

type Props = {
  station: Station
  particleVariant?: 'leaves' | 'heal' | 'embers' | 'snow' | 'default'
  backdrop?: ReactNode
  /* interactive widget shown beside the lore */
  widget?: ReactNode
  /* mirror layout (image on right) */
  flip?: boolean
}

export function YokaiStation({
  station,
  particleVariant = 'default',
  backdrop,
  widget,
  flip = false,
}: Props) {
  const { accent } = station.theme

  return (
    <DepthStation
      station={station}
      backdrop={
        <>
          {backdrop}
          <Particles color={accent} variant={particleVariant} />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(60% 60% at ${flip ? '75%' : '25%'} 50%, ${accent}1f 0%, transparent 70%)`,
            }}
          />
        </>
      }
    >
      <motion.div
        variants={loreContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.4 }}
        className={`grid items-center gap-8 md:grid-cols-2 md:gap-12 ${
          flip ? 'md:[direction:rtl]' : ''
        }`}
      >
        <div className="flex flex-col gap-6 [direction:ltr]">
          <StationHeader station={station} />
          <div className="flex flex-col gap-3">
            <LoreCard station={station} field="folclore" index={0} />
            <LoreCard station={station} field="emAssai" index={1} />
            <LoreCard station={station} field="design" index={2} />
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 [direction:ltr]">
          {station.image && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ amount: 0.4 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative"
            >
              <div
                aria-hidden
                className="absolute inset-0 -z-10 rounded-full blur-3xl"
                style={{ backgroundColor: `${accent}33` }}
              />
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Image
                  src={station.image || '/placeholder.svg'}
                  alt={`Escultura do Yokai ${station.name}`}
                  width={420}
                  height={420}
                  className="h-auto w-[260px] select-none object-contain drop-shadow-2xl md:w-[360px]"
                  priority={station.index <= 2}
                />
              </motion.div>
            </motion.div>
          )}
          {widget}
        </div>
      </motion.div>
    </DepthStation>
  )
}
