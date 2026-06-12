'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react'
import { STATIONS } from '@/lib/stations'

type JourneyContextValue = {
  activeIndex: number
  setActiveIndex: (i: number) => void
  accent: string
  hovering: boolean
  setHovering: (h: boolean) => void
}

const JourneyContext = createContext<JourneyContextValue | null>(null)

export function JourneyProvider({ children }: { children: ReactNode }) {
  const [activeIndex, setActiveIndexState] = useState(0)
  const [hovering, setHovering] = useState(false)

  const setActiveIndex = useCallback((i: number) => {
    setActiveIndexState((prev) => (prev === i ? prev : i))
  }, [])

  const accent = STATIONS[activeIndex]?.theme.accent ?? '#c8a96e'

  return (
    <JourneyContext.Provider
      value={{ activeIndex, setActiveIndex, accent, hovering, setHovering }}
    >
      {children}
    </JourneyContext.Provider>
  )
}

export function useJourney() {
  const ctx = useContext(JourneyContext)
  if (!ctx) throw new Error('useJourney must be used within JourneyProvider')
  return ctx
}
