import { useEffect, useRef, useState } from 'react'
import {
  elapsedMissionMs,
  getFlightMode,
  missionDurationMs,
  missionProgress,
  type FlightMode,
} from '../lib/christmasCalendar'
import { positionAtProgress, trailPositions, type Waypoint } from '../lib/flightPath'
import {
  computeStats,
  computeTelemetry,
  type DeliveryStats,
  type Telemetry,
} from '../lib/statsEngine'
import type { LatLng } from '../lib/geo'

export type SantaState = {
  mode: FlightMode
  progress: number
  position: LatLng
  heading: number
  nextCity: Waypoint
  trail: LatLng[]
  stats: DeliveryStats
  telemetry: Telemetry
  paused: boolean
}

export function useSantaTelemetry(paused: boolean) {
  const [state, setState] = useState<SantaState>(() => buildState(new Date(), paused))
  const pausedRef = useRef(paused)
  pausedRef.current = paused

  useEffect(() => {
    const id = window.setInterval(() => {
      if (pausedRef.current) return
      setState(buildState(new Date(), false))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return state
}

function buildState(now: Date, paused: boolean): SantaState {
  const mode = getFlightMode(now)
  const dur = missionDurationMs(mode)
  let progress = missionProgress(now, mode)
  if (mode === 'REHEARSAL') {
    progress = (elapsedMissionMs(now, mode) / dur) % 1
  }
  const { position, heading, nextCity, currentLeg } = positionAtProgress(progress)
  const dwell = currentLeg.to.dwellFactor ?? 1
  const telemetry = computeTelemetry(progress, heading, dwell, now)
  return {
    mode,
    progress,
    position,
    heading,
    nextCity,
    trail: trailPositions(progress, 24),
    stats: computeStats(progress, mode),
    telemetry,
    paused,
  }
}