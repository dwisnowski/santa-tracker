import { motion } from 'framer-motion'
import {
  DEFAULT_TIMEZONE,
  formatCountdownParts,
  formatVisitLocal,
  TIMEZONE_CHOICES,
  type ArrivalStatus,
} from '../lib/localArrival'
import type { GeoState } from '../hooks/useLocalArrival'
import { CountdownOrnaments } from './charts/festiveWidgets'

type Props = {
  arrival: ArrivalStatus
  timeZone: string
  setTimeZone: (tz: string) => void
  manualTz: boolean
  geo: GeoState
  onRequestGeo: () => void
}

export function ArrivalCard({
  arrival,
  timeZone,
  setTimeZone,
  manualTz,
  geo,
  onRequestGeo,
}: Props) {
  const showPicker = manualTz || geo.status === 'denied'

  return (
    <motion.section
      className="rounded-lg border border-[#c41e3a]/40 bg-gradient-to-br from-[#1b3326] to-[#14261c]/95 p-4 shadow-lg shadow-black/25"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      aria-live="polite"
    >
      <h2 className="font-mono text-xs tracking-wider text-[#e8b84a]">YOUR DELIVERY WINDOW</h2>
      <p className="mt-1 text-[11px] text-[#b5a89a]">
        Approximate · westbound route · local midnight Dec 24→25
      </p>

      {geo.status === 'prompting' && (
        <p className="mt-3 font-mono text-xs text-[#b5a89a]">Requesting rooftop coordinates…</p>
      )}

      {showPicker && (
        <div className="mt-3">
          <label className="font-mono text-[10px] text-[#b5a89a]" htmlFor="tz-select">
            Time zone {geo.status === 'denied' ? '(location unavailable)' : ''}
          </label>
          <select
            id="tz-select"
            className="mt-1 w-full rounded border border-[#3f6b4a] bg-[#221c18] px-2 py-1.5 font-mono text-xs text-[#f4ead8]"
            value={timeZone}
            onChange={(e) => setTimeZone(e.target.value)}
          >
            {TIMEZONE_CHOICES.map((z) => (
              <option key={z.id} value={z.id}>
                {z.label}
              </option>
            ))}
            {!TIMEZONE_CHOICES.some((z) => z.id === timeZone) && (
              <option value={timeZone}>{timeZone}</option>
            )}
          </select>
          {geo.status === 'denied' && (
            <button
              type="button"
              className="mt-2 font-mono text-[10px] text-[#e8b84a] underline-offset-2 hover:underline"
              onClick={onRequestGeo}
            >
              Try location again
            </button>
          )}
        </div>
      )}

      {geo.status === 'granted' && (
        <p className="mt-2 font-mono text-[10px] text-[#3dba6a]/90">
          Sector locked from your device · {timeZone !== DEFAULT_TIMEZONE ? timeZone : 'local time'}
        </p>
      )}

      <motion.div className="mt-4" layout>
        {arrival.kind === 'countdown' ? (
          <CountdownDisplay ms={arrival.msRemaining} />
        ) : (
          <VisitedDisplay at={arrival.at} timeZone={timeZone} />
        )}
      </motion.div>
    </motion.section>
  )
}

function CountdownDisplay({ ms }: { ms: number }) {
  const { h, m, s } = formatCountdownParts(ms)
  return (
    <div>
      <p className="text-sm text-[#f3d48a]/90">Arrives at your home in</p>
      <CountdownOrnaments h={h} m={m} s={s} />
      <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-[#f4ead8] sm:text-3xl">
        {h.toLocaleString()}h {String(m).padStart(2, '0')}m {String(s).padStart(2, '0')}s
      </p>
    </div>
  )
}

function VisitedDisplay({ at, timeZone }: { at: Date; timeZone: string }) {
  return (
    <div>
      <p className="text-sm text-[#3dba6a]/90">Santa visited you at</p>
      <p className="mt-1 font-mono text-base text-[#f4ead8]">{formatVisitLocal(at, timeZone)}</p>
      <p className="mt-2 text-xs text-[#b5a89a]">Hope the cookies were worth the trip.</p>
    </div>
  )
}