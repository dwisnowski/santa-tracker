import { motion } from 'framer-motion'
import type { Telemetry } from '../lib/statsEngine'

type Props = {
  telemetry: Telemetry
  metricUnits: boolean
  nextCity: string
}

function Row({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="flex justify-between gap-2 border-b border-slate-800/80 py-1.5 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="font-mono text-cyan-100">
        {value}
        {unit && <span className="text-slate-500"> {unit}</span>}
      </span>
    </div>
  )
}

export function Hud({ telemetry: t, metricUnits, nextCity }: Props) {
  const speed = metricUnits
    ? Math.round(t.groundSpeedMph * 1.60934)
    : t.groundSpeedMph
  const speedUnit = metricUnits ? 'km/h' : 'mph'
  const alt = metricUnits ? Math.round(t.altitudeFt * 0.3048) : t.altitudeFt
  const altUnit = metricUnits ? 'm' : 'ft'

  return (
    <motion.aside
      className="rounded-lg border border-cyan-900/40 bg-slate-950/90 p-4 shadow-lg shadow-cyan-950/20"
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <h2 className="mb-3 font-mono text-xs tracking-wider text-cyan-400">TELEMETRY</h2>
      <Row label="Ground speed" value={`${speed.toLocaleString()}`} unit={speedUnit} />
      <Row label="Mach (gifts adjusted)" value={t.groundSpeedMach.toFixed(2)} />
      <Row label="Altitude" value={alt.toLocaleString()} unit={altUnit} />
      <Row label="Heading" value={`${t.heading}°`} />
      <Row label="Santa time (NP)" value={t.santaTimeUtc} />
      <Row label="ETA next city" value={`${t.etaNextCityMin}`} unit="min" />
      <Row label="Next stop" value={nextCity} />
      <Row label="Presents / sec" value={t.presentsPerSec.toLocaleString()} />
      <Row label="Cookies consumed" value={t.cookiesConsumed.toLocaleString()} />
      <Row label="Milk volume" value={t.milkLiters.toLocaleString()} unit="L" />
      <Row label="Reindeer stamina" value={`${t.reindeerStamina}%`} />
      <Row
        label="Rudolph beacon"
        value={t.rudolphBeacon ? 'ON ●' : 'STBY ○'}
      />
      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded bg-slate-900/80 p-2">
          <p className="text-slate-500">Kids asleep (TZ)</p>
          <p className="font-mono text-lg text-emerald-300">{t.kidsAsleepPct}%</p>
        </div>
        <div className="rounded bg-slate-900/80 p-2">
          <p className="text-slate-500">Chimney integrity</p>
          <p className="font-mono text-lg text-amber-300">{t.chimneyIntegrity}</p>
        </div>
      </div>
    </motion.aside>
  )
}