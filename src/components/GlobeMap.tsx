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
      <div className="relative aspect-square w-full overflow-hidden rounded-full border-2 border-cyan-800/60 bg-gradient-to-b from-slate-950 via-black to-slate-950 shadow-[0_0_60px_rgba(34,211,238,0.15)]">
        <div
          className="pointer-events-none absolute -inset-4 rounded-full opacity-40 blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.25) 0%, rgba(124,58,237,0.15) 45%, transparent 70%)',
          }}
        />
        <Suspense
          fallback={
            <div className="flex h-full items-center justify-center font-mono text-xs text-cyan-500/80">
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
          <p className="pointer-events-none absolute bottom-4 left-0 right-0 text-center font-mono text-xs text-slate-300">
            Sleigh at North Pole — awaiting launch
          </p>
        )}
      </div>
      {ping && (
        <div className="pointer-events-none absolute -bottom-2 left-1/2 z-30 -translate-x-1/2 translate-y-full rounded border border-cyan-500/50 bg-slate-950/95 px-4 py-2 font-mono text-sm text-cyan-200">
          SENSOR PING: {ping}
        </div>
      )}
    </div>
  )
}