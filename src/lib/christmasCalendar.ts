export type FlightMode = 'LIVE' | 'REHEARSAL' | 'COUNTDOWN'

const LAUNCH_MONTH = 11 // December (0-indexed)
const LAUNCH_DAY = 24

/** LIVE window: Dec 24 00:00 UTC through Dec 25 12:00 UTC */
const LIVE_END_HOURS = 36

export function getFlightMode(now: Date = new Date()): FlightMode {
  const y = now.getUTCFullYear()
  const launch = Date.UTC(y, LAUNCH_MONTH, LAUNCH_DAY, 0, 0, 0)
  const liveEnd = launch + LIVE_END_HOURS * 60 * 60 * 1000
  const t = now.getTime()

  if (t < launch) return 'COUNTDOWN'
  if (t >= launch && t < liveEnd) return 'LIVE'
  return 'REHEARSAL'
}

export function msUntilLaunch(now: Date = new Date()): number {
  const y = now.getUTCFullYear()
  let launch = Date.UTC(y, LAUNCH_MONTH, LAUNCH_DAY, 0, 0, 0)
  if (now.getTime() >= launch) {
    launch = Date.UTC(y + 1, LAUNCH_MONTH, LAUNCH_DAY, 0, 0, 0)
  }
  return Math.max(0, launch - now.getTime())
}

export function elapsedMissionMs(now: Date = new Date(), mode: FlightMode): number {
  if (mode === 'COUNTDOWN') return 0
  if (mode === 'REHEARSAL') {
    const loop = 90_000
    return now.getTime() % loop
  }
  const y = now.getUTCFullYear()
  const launch = Date.UTC(y, LAUNCH_MONTH, LAUNCH_DAY, 0, 0, 0)
  return Math.max(0, now.getTime() - launch)
}

export function missionDurationMs(mode: FlightMode): number {
  if (mode === 'REHEARSAL') return 90_000
  if (mode === 'LIVE') return LIVE_END_HOURS * 60 * 60 * 1000
  return 1
}

export function missionProgress(now: Date = new Date(), mode?: FlightMode): number {
  const m = mode ?? getFlightMode(now)
  if (m === 'COUNTDOWN') return 0
  const elapsed = elapsedMissionMs(now, m)
  const dur = missionDurationMs(m)
  return Math.min(1, elapsed / dur)
}