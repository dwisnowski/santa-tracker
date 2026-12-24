import { lazy, Suspense, useCallback, useState } from 'react'
import type { FlightMode } from '../lib/christmasCalendar'
import type { LatLng } from '../lib/geo'
import type { Telemetry } from '../lib/statsEngine'
import { SantaCamOverlay } from './SantaCamOverlay'

const GlobeScene = lazy(() =>
  import('./GlobeScene').then((m) => ({ default: m.GlobeScene })),
)

type Props = {
  position: LatLng
  heading: number
  trail: LatLng[]
  nextCity: LatLng
  nextCityName: string
  mode: FlightMode
  paused: boolean
  santaCam: boolean
  telemetry: Telemetry
}

export function GlobeMap({
  position,
  heading,
  trail,
  nextCity,
  nextCityName,
  mode,
  paused,
  santaCam,
  telemetry,
}: Props) {
  const [ping, setPing] = useState<string | null>(null)

  const onPing = useCallback((label: string) => {
    setPing(label)
    window.setTimeout(() => setPing(null), 2500)
  }, [])

  return (
    <div className="relative mx-auto flex w-full max-w-[min(52vh,480px)] justify-center">
      <div className="relative aspect-square w-full overflow-hidden rounded-full border-2 border-[#c41e3a]/50 bg-gradient-to-b from-[#14261c] via-black to-[#14261c] shadow-[0_0_60px_rgba(196,30,58,0.2)]">
        <div
          className="pointer-events-none absolute -inset-4 rounded-full opacity-40 blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(196,30,58,0.25) 0%, rgba(31,122,69,0.25) 45%, transparent 70%)',
          }}
        />
        <Suspense
          fallback={
            <div className="flex h-full items-center justify-center font-mono text-xs text-[#e8b84a]/80">
              Loading orbital sensors…
            </div>
          }
        >
          <GlobeScene
            position={position}
            trail={trail}
            nextCity={nextCity}
            mode={mode}
            paused={paused}
            onPing={onPing}
          />
        </Suspense>
        <SantaCamOverlay
          active={santaCam}
          city={nextCityName}
          heading={heading}
          telemetry={telemetry}
        />
        {mode === 'COUNTDOWN' && (
          <p className="pointer-events-none absolute bottom-4 left-0 right-0 text-center font-mono text-xs text-[#f4ead8]">
            Sleigh at North Pole — awaiting launch
          </p>
        )}
      </div>
      {ping && (
        <div className="pointer-events-none absolute -bottom-2 left-1/2 z-30 -translate-x-1/2 translate-y-full rounded border border-[#e8b84a]/50 bg-[#14261c]/95 px-4 py-2 font-mono text-sm text-[#f3d48a]">
          SENSOR PING: {ping}
        </div>
      )}
    </div>
  )
}