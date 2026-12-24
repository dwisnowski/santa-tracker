import { useMemo } from 'react'
import type { FlightMode } from '../lib/christmasCalendar'
import type { GeoState } from '../hooks/useLocalArrival'
import { DEFAULT_TIMEZONE, TIMEZONE_CHOICES } from '../lib/localArrival'
import { nearestCityName } from '../lib/flightPath'
import { buildRouteAgenda, type HomeAgendaTarget } from '../lib/routeAgenda'

type Props = {
  progress: number
  mode: FlightMode
  geo: GeoState
  timeZone: string
}

const SHOW_MAX = 9

const TZ_COORDS: Record<string, { lat: number; lng: number }> = {
  'America/Chicago': { lat: 41.88, lng: -87.63 },
  'America/New_York': { lat: 40.71, lng: -74.01 },
  'America/Denver': { lat: 39.74, lng: -104.99 },
  'America/Los_Angeles': { lat: 34.05, lng: -118.24 },
  'America/Anchorage': { lat: 61.22, lng: -149.9 },
  'Pacific/Honolulu': { lat: 21.31, lng: -157.86 },
  'Europe/London': { lat: 51.51, lng: -0.13 },
  'Europe/Paris': { lat: 48.86, lng: 2.35 },
  'Asia/Tokyo': { lat: 35.68, lng: 139.69 },
  'Australia/Sydney': { lat: -33.87, lng: 151.21 },
  UTC: { lat: 51.5, lng: 0 },
}

function homeTarget(geo: GeoState, timeZone: string): HomeAgendaTarget {
  const coords =
    geo.status === 'granted'
      ? { lat: geo.latitude, lng: geo.longitude }
      : (TZ_COORDS[timeZone] ?? TZ_COORDS[DEFAULT_TIMEZONE])

  let label = 'Your home'
  if (geo.status === 'granted') {
    label = `Your home (${nearestCityName(geo.latitude, geo.longitude)})`
  } else {
    const choice = TIMEZONE_CHOICES.find((c) => c.id === timeZone)
    if (choice) {
      const paren = choice.label.match(/\(([^)]+)\)/)
      label = paren ? `Your home (${paren[1]} area)` : `Your home (${choice.label})`
    }
  }

  return { ...coords, label }
}

export function RouteAgenda({ progress, mode, geo, timeZone }: Props) {
  const home = useMemo(() => homeTarget(geo, timeZone), [geo, timeZone])
  const stops = useMemo(() => buildRouteAgenda(progress, home), [progress, home])

  if (mode === 'COUNTDOWN') {
    return (
      <section className="rounded-lg border border-[#3f6b4a] bg-[#14261c]/90 p-3">
        <h2 className="font-mono text-xs tracking-wider text-[#e8b84a]">ROUTE AGENDA</h2>
        <p className="mt-2 text-sm text-[#b5a89a]">
          Flight plan unlocks at launch — reindeer rehearsal in progress at the North Pole.
        </p>
      </section>
    )
  }

  const visible = stops.slice(0, SHOW_MAX)
  const hidden = stops.length - visible.length

  return (
    <section
      className="rounded-lg border border-[#3f6b4a] bg-[#14261c]/90 p-3"
      aria-label="Santa route agenda"
    >
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <h2 className="font-mono text-xs tracking-wider text-[#e8b84a]">ROUTE AGENDA</h2>
        <span className="font-mono text-[10px] text-[#b5a89a]">Before your stop</span>
      </div>
      <ol className="space-y-1.5">
        {visible.map((stop, i) => (
          <li
            key={`${stop.name}-${i}`}
            className={`flex items-start gap-2 rounded border px-2 py-1.5 text-sm ${
              stop.status === 'next'
                ? 'border-[#e8b84a]/60 bg-[#1b3326]'
                : stop.status === 'home'
                  ? 'border-[#c41e3a]/50 bg-[#2a1520]/50'
                  : 'border-transparent bg-[#1a1614]/40'
            }`}
          >
            <span className="mt-0.5 shrink-0 font-mono text-[10px] text-[#8a7d70]" aria-hidden>
              {stop.status === 'home' ? '★' : stop.status === 'next' ? '→' : '○'}
            </span>
            <span
              className={`min-w-0 flex-1 font-mono leading-snug ${
                stop.status === 'next'
                  ? 'text-[#f3d48a]'
                  : stop.status === 'home'
                    ? 'text-[#f4ead8]'
                    : 'text-[#b5a89a]'
              }`}
            >
              {stop.name}
              {stop.status === 'next' && (
                <span className="ml-1.5 text-[10px] uppercase tracking-wide text-[#3dba6a]">
                  Next
                </span>
              )}
              {stop.status === 'home' && (
                <span className="ml-1.5 text-[10px] uppercase tracking-wide text-[#e8b84a]">
                  Your delivery
                </span>
              )}
            </span>
          </li>
        ))}
      </ol>
      {hidden > 0 && (
        <p className="mt-2 font-mono text-[10px] text-[#8a7d70]">
          + {hidden} more gift sectors folded into the flight plan
        </p>
      )}
    </section>
  )
}