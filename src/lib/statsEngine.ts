import type { FlightMode } from './christmasCalendar'

const TOTAL_HOMES = 2_400_000_000

export type DeliveryStats = {
  homesVisited: number
  homesRemaining: number
  chimneyPct: number
  doorPct: number
  windowPct: number
  stockingsFilled: number
  treesServiced: number
  roofsParked: number
  countriesCrossed: number
  timezonesCleared: number
  timezonesRemaining: number
  nicePct: number
  weatherDelays: number
  giftsByCategory: { label: string; pct: number }[]
}

function seededNoise(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

export function computeStats(progress: number, mode: FlightMode): DeliveryStats {
  const p = Math.max(0, Math.min(1, progress))
  const boost = mode === 'REHEARSAL' ? 0.85 : 1
  const visited = Math.floor(TOTAL_HOMES * p * boost)

  const chimney = 58 + seededNoise(p * 100) * 8
  const door = 28 + seededNoise(p * 200) * 6
  const window = 100 - chimney - door

  return {
    homesVisited: visited,
    homesRemaining: TOTAL_HOMES - visited,
    chimneyPct: Math.round(chimney * 10) / 10,
    doorPct: Math.round(door * 10) / 10,
    windowPct: Math.round(window * 10) / 10,
    stockingsFilled: Math.floor(visited * 1.12),
    treesServiced: Math.floor(visited * 0.34),
    roofsParked: Math.floor(visited * 0.00012),
    countriesCrossed: Math.min(195, Math.floor(12 + p * 183)),
    timezonesCleared: Math.min(24, Math.floor(p * 24)),
    timezonesRemaining: Math.max(0, 24 - Math.floor(p * 24)),
    nicePct: 92 + seededNoise(p * 50) * 3,
    weatherDelays: Math.floor(p * 420 + seededNoise(p) * 40),
    giftsByCategory: [
      { label: 'Toys', pct: 38 },
      { label: 'Books', pct: 14 },
      { label: 'Socks', pct: 11 },
      { label: 'Tech', pct: 19 },
      { label: 'Mystery lumps', pct: 18 },
    ],
  }
}

export type Telemetry = {
  groundSpeedMph: number
  groundSpeedMach: number
  altitudeFt: number
  heading: number
  santaTimeUtc: string
  etaNextCityMin: number
  presentsPerSec: number
  cookiesConsumed: number
  milkLiters: number
  reindeerStamina: number
  rudolphBeacon: boolean
  kidsAsleepPct: number
  chimneyIntegrity: number
}

export function computeTelemetry(
  progress: number,
  heading: number,
  legDensity: number,
  now: Date,
): Telemetry {
  const p = progress
  const ocean = legDensity < 1.1
  const baseMph = ocean ? 4200 + Math.sin(p * 40) * 200 : 1800 + Math.sin(p * 80) * 300
  const mph = baseMph * (0.9 + seededNoise(p * 17) * 0.2)
  const mach = mph / 761
  const alt = ocean ? 42000 + Math.sin(p * 20) * 5000 : 1200 + Math.sin(p * 60) * 400

  const utcH = now.getUTCHours()
  const santaH = (utcH + 12) % 24
  const santaTimeUtc = `${String(santaH).padStart(2, '0')}:${String(now.getUTCMinutes()).padStart(2, '0')} NP`

  const tzOffset = Math.floor((now.getTime() / 3_600_000) % 24)
  const localHour = new Date(now.getTime() + tzOffset * 3_600_000).getUTCHours()
  const kidsAsleep = localHour >= 20 || localHour < 6 ? 78 + seededNoise(p) * 18 : 22 + seededNoise(p) * 15

  return {
    groundSpeedMph: Math.round(mph),
    groundSpeedMach: Math.round(mach * 100) / 100,
    altitudeFt: Math.round(alt),
    heading: Math.round(heading),
    santaTimeUtc,
    etaNextCityMin: Math.max(1, Math.round((1 - (p % 0.08)) * 12)),
    presentsPerSec: Math.round(1800 + p * 4200 + seededNoise(p * 3) * 200),
    cookiesConsumed: Math.floor(p * 4_200_000 + 1200),
    milkLiters: Math.round(p * 890_000 + seededNoise(p) * 500),
    reindeerStamina: Math.round(55 + Math.sin(p * 30) * 35 - (tzOffset % 5) * 2),
    rudolphBeacon: seededNoise(p * 99) > 0.35,
    kidsAsleepPct: Math.round(kidsAsleep),
    chimneyIntegrity: Math.round(70 + seededNoise(p * 7) * 25),
  }
}