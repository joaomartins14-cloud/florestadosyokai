import { STATIONS } from '@/lib/stations'
import { JourneyProvider } from '@/components/journey-context'
import { SmoothScroll } from '@/components/smooth-scroll'
import { SpiritCursor } from '@/components/spirit-cursor'
import { NavHud } from '@/components/nav-hud'
import { KanjiHud } from '@/components/kanji-hud'
import { FogOverlay } from '@/components/fog-overlay'
import { PortalHero } from '@/components/stations/portal-hero'
import { YokaiStation } from '@/components/stations/yokai-station'
import { KitsuneStation } from '@/components/stations/kitsune-station'
import { YureiStation } from '@/components/stations/yurei-station'
import { CasaKuraStation } from '@/components/stations/casa-kura-station'
import {
  VitalityWidget,
  PluviometerWidget,
  ProsperityWidget,
  RadarWidget,
} from '@/components/widgets'
import {
  WaterBackdrop,
  MeshBackdrop,
  GlitchBackdrop,
} from '@/components/backdrops'

export default function Page() {
  return (
    <JourneyProvider>
      <SmoothScroll />
      <SpiritCursor />
      <FogOverlay />
      <NavHud />
      <KanjiHud />

      <main className="relative">
        {/* 00 — Portal Kabukimon */}
        <PortalHero />

        {/* 01 — Kodama */}
        <YokaiStation
          station={STATIONS[1]}
          particleVariant="leaves"
          widget={<VitalityWidget color={STATIONS[1].theme.accent} />}
        />

        {/* 02 — Kappa */}
        <YokaiStation
          station={STATIONS[2]}
          particleVariant="default"
          flip
          backdrop={<WaterBackdrop color={STATIONS[2].theme.accent} />}
          widget={<PluviometerWidget color={STATIONS[2].theme.accent} />}
        />

        {/* 03 — Tanuki */}
        <YokaiStation
          station={STATIONS[3]}
          particleVariant="embers"
          widget={<ProsperityWidget color={STATIONS[3].theme.accent} />}
        />

        {/* 04 — Kitsune (horizontal) */}
        <KitsuneStation />

        {/* 05 — Tengu */}
        <YokaiStation
          station={STATIONS[5]}
          particleVariant="default"
          flip
          widget={<RadarWidget color={STATIONS[5].theme.accent} />}
        />

        {/* 06 — Amabie */}
        <YokaiStation
          station={STATIONS[6]}
          particleVariant="heal"
          backdrop={<MeshBackdrop color={STATIONS[6].theme.accent} />}
        />

        {/* 07 — Tsukumogami */}
        <YokaiStation
          station={STATIONS[7]}
          particleVariant="default"
          flip
          backdrop={<GlitchBackdrop color={STATIONS[7].theme.accent} />}
        />

        {/* 08 — Yūrei (silence) */}
        <YureiStation />

        {/* 09 — Casa de Chá & Kura */}
        <CasaKuraStation />
      </main>
    </JourneyProvider>
  )
}
