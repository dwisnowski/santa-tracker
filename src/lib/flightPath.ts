import {
  bearingDeg,
  haversineKm,
  interpolateLatLng,
  type LatLng,
} from './geo'

export type Waypoint = LatLng & { name: string; dwellFactor?: number }

/** Westbound great-circle tour — synthetic pole start then population bands */
export const WAYPOINTS: Waypoint[] = [
  { name: 'North Pole HQ', lat: 89.5, lng: 0 },
  { name: 'Murmansk', lat: 68.9, lng: 33.1 },
  { name: 'Tokyo', lat: 35.7, lng: 139.7, dwellFactor: 1.4 },
  { name: 'Sydney', lat: -33.9, lng: 151.2, dwellFactor: 1.2 },
  { name: 'Auckland', lat: -36.8, lng: 174.8 },
  { name: 'Honolulu', lat: 21.3, lng: -157.8 },
  { name: 'Los Angeles', lat: 34.1, lng: -118.2, dwellFactor: 1.5 },
  { name: 'Mexico City', lat: 19.4, lng: -99.1 },
  { name: 'New York', lat: 40.7, lng: -74.0, dwellFactor: 1.4 },
  { name: 'São Paulo', lat: -23.5, lng: -46.6 },
  { name: 'London', lat: 51.5, lng: -0.1, dwellFactor: 1.3 },
  { name: 'Cairo', lat: 30.0, lng: 31.2 },
  { name: 'Mumbai', lat: 19.1, lng: 72.9, dwellFactor: 1.4 },
  { name: 'North Pole HQ', lat: 89.5, lng: -90 },
]

type Segment = { from: Waypoint; to: Waypoint; weight: number; dist: number }

function buildSegments(): Segment[] {
  const segs: Segment[] = []
  for (let i = 0; i < WAYPOINTS.length - 1; i++) {
    const from = WAYPOINTS[i]
    const to = WAYPOINTS[i + 1]
    const dist = haversineKm(from, to)
    const weight = dist * ((from.dwellFactor ?? 1) + (to.dwellFactor ?? 1)) / 2
    segs.push({ from, to, weight, dist })
  }
  return segs
}

const SEGMENTS = buildSegments()
const TOTAL_WEIGHT = SEGMENTS.reduce((s, x) => s + x.weight, 0)

export function positionAtProgress(progress: number): {
  position: LatLng
  heading: number
  nextCity: Waypoint
  currentLeg: { from: Waypoint; to: Waypoint }
} {
  const p = ((progress % 1) + 1) % 1
  let target = p * TOTAL_WEIGHT
  for (const seg of SEGMENTS) {
    if (target <= seg.weight) {
      const t = seg.weight > 0 ? target / seg.weight : 0
      const position = interpolateLatLng(seg.from, seg.to, t)
      const ahead = interpolateLatLng(seg.from, seg.to, Math.min(1, t + 0.02))
      return {
        position,
        heading: bearingDeg(position, ahead),
        nextCity: seg.to,
        currentLeg: { from: seg.from, to: seg.to },
      }
    }
    target -= seg.weight
  }
  const last = SEGMENTS[SEGMENTS.length - 1]
  return {
    position: last.to,
    heading: 0,
    nextCity: last.to,
    currentLeg: { from: last.from, to: last.to },
  }
}

/** Deterministic trail samples for map */
export function trailPositions(progress: number, count: number): LatLng[] {
  const out: LatLng[] = []
  for (let i = count; i >= 0; i--) {
    const p = Math.max(0, progress - i * 0.003)
    out.push(positionAtProgress(p).position)
  }
  return out
}

export function nearestCityName(lat: number, lng: number): string {
  let best = WAYPOINTS[0]
  let bestD = Infinity
  for (const w of WAYPOINTS) {
    const d = haversineKm({ lat, lng }, w)
    if (d < bestD) {
      bestD = d
      best = w
    }
  }
  if (bestD < 400) return best.name
  if (lat > 66) return 'Arctic sector'
  if (lat < -60) return 'Antarctic research corridor'
  if (lng > 60 && lng < 150 && lat > 0) return 'Asia-Pacific grid'
  if (lng < -30 && lat > 15) return 'North Atlantic lane'
  if (lng < -60 && lat < 15) return 'Americas south band'
  return 'Oceanic gift-delivery lane'
}