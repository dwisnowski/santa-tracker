import { motion } from 'framer-motion'
import type { Telemetry } from '../lib/statsEngine'
import { ChimneyReadout } from './charts/ChimneyReadout'
import { FillMeter } from './charts/FillMeter'
import { ProgressRing } from './charts/ProgressRing'
import {
  AltitudeSky,
  CompassRose,
  EtaSleigh,
  GiftBurst,
  NorthPoleClock,
  RudolphNose,
  SpeedGauge,
} from './charts/telemetryWidgets'

type Props = {
  telemetry: Telemetry
  metricUnits: boolean
  nextCity: string
}

function Row({
  label,
  value,
  unit,
}: {
  label: string
  value: React.ReactNode
  unit?: string
}) {
  return (
    <div className="flex justify-between gap-2 border-b border-[#3f6b4a]/40 py-1.5 text-sm">
      <span className="text-[#b5a89a]">{label}</span>
      <span className="font-mono text-[#f4ead8]">
        {value}
        {unit && <span className="text-[#b5a89a]"> {unit}</span>}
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

  const beaconDot = t.rudolphBeacon ? (
    <span className="mr-1 inline-block h-2 w-2 rounded-full bg-[#f0435a] shadow-[0_0_6px_#f0435a]" />
  ) : (
    <span className="mr-1 inline-block h-2 w-2 rounded-full bg-[#2a211c]" />
  )

  return (
    <motion.aside
      className="rounded-lg border border-[#3f6b4a] bg-[#14261c]/95 p-4 shadow-lg shadow-black/30"
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <h2 className="mb-3 font-mono text-xs tracking-wider text-[#e8b84a]">TELEMETRY</h2>
      <div className="mb-4 flex flex-wrap justify-center gap-3">
        <ProgressRing
          label="Reindeer stamina"
          display={`${t.reindeerStamina}%`}
          value={t.reindeerStamina}
          color="#3dba6a"
        />
        <ProgressRing
          label="Kids asleep"
          display={`${t.kidsAsleepPct}%`}
          value={t.kidsAsleepPct}
          color="#e8b84a"
        />
        <ChimneyReadout score={t.chimneyIntegrity} />
      </div>

      <div className="mb-4 grid grid-cols-3 gap-1.5 sm:grid-cols-4">
        <SpeedGauge mph={t.groundSpeedMph} />
        <AltitudeSky altitudeFt={t.altitudeFt} />
        <CompassRose heading={t.heading} />
        <NorthPoleClock santaTimeUtc={t.santaTimeUtc} />
        <GiftBurst presentsPerSec={t.presentsPerSec} />
        <RudolphNose on={t.rudolphBeacon} />
        <EtaSleigh etaMin={t.etaNextCityMin} />
      </div>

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
        value={
          <>
            {beaconDot}
            {t.rudolphBeacon ? 'ON ●' : 'STBY ○'}
          </>
        }
      />
      <motion.div className="mt-3 grid grid-cols-2 gap-2" layout>
        <div className="rounded bg-[#1b3326]/80 p-2">
          <p className="text-[#b5a89a]">Kids asleep (TZ)</p>
          <p className="font-mono text-lg text-[#3dba6a]">{t.kidsAsleepPct}%</p>
        </div>
        <ChimneyReadout score={t.chimneyIntegrity} compact />
      </motion.div>
      <motion.div className="mt-3 grid gap-2" layout>
        <FillMeter
          label="Cookie jar"
          valueLabel={t.cookiesConsumed.toLocaleString()}
          fill={Math.min(1, t.cookiesConsumed / 4_200_000)}
        />
        <FillMeter
          label="Milk thermos"
          valueLabel={`${t.milkLiters.toLocaleString()} L`}
          fill={Math.min(1, t.milkLiters / 890_000)}
        />
      </motion.div>
    </motion.aside>
  )
}