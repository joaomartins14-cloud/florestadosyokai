'use client'

import { STATIONS } from '@/lib/stations'
import { useJourney } from './journey-context'

export function NavHud() {
  const { activeIndex, accent } = useJourney()

  function goTo(id: string) {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav
      aria-label="Navegação das estações"
      className="fixed left-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-4 md:flex"
    >
      <div
        className="h-px w-4 origin-top"
        style={{ backgroundColor: `${accent}40` }}
        aria-hidden
      />
      {STATIONS.map((s) => {
        const isActive = s.index === activeIndex
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => goTo(s.id)}
            data-cursor-hover
            className="group relative flex items-center"
            aria-label={`Ir para ${s.name}`}
            aria-current={isActive ? 'true' : undefined}
          >
            <span
              className="block rounded-full transition-all duration-500"
              style={{
                width: isActive ? 10 : 6,
                height: isActive ? 10 : 6,
                backgroundColor: isActive ? accent : `${accent}55`,
                boxShadow: isActive ? `0 0 12px 2px ${accent}` : 'none',
              }}
            />
            <span
              className="pointer-events-none absolute left-6 whitespace-nowrap rounded-full border border-border bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-widest opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
              style={{ color: accent }}
            >
              {String(s.index).padStart(2, '0')} · {s.hud}
            </span>
          </button>
        )
      })}
      <div
        className="h-px w-4 origin-bottom"
        style={{ backgroundColor: `${accent}40` }}
        aria-hidden
      />
    </nav>
  )
}
