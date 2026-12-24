import { useCallback, useEffect, useState } from 'react'
import {
  DEFAULT_TIMEZONE,
  getArrivalStatus,
  type ArrivalStatus,
} from '../lib/localArrival'

export type GeoState =
  | { status: 'idle' }
  | { status: 'prompting' }
  | { status: 'granted'; latitude: number; longitude: number }
  | { status: 'denied' }

export function useLocalArrival() {
  const [timeZone, setTimeZone] = useState(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || DEFAULT_TIMEZONE
    } catch {
      return DEFAULT_TIMEZONE
    }
  })
  const [geo, setGeo] = useState<GeoState>({ status: 'idle' })
  const [arrival, setArrival] = useState<ArrivalStatus>(() => getArrivalStatus(timeZone))
  const [manualTz, setManualTz] = useState(false)

  const requestGeo = useCallback(() => {
    if (!navigator.geolocation) {
      setGeo({ status: 'denied' })
      setManualTz(true)
      setTimeZone(DEFAULT_TIMEZONE)
      return
    }
    setGeo({ status: 'prompting' })
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeo({
          status: 'granted',
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        })
        try {
          const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
          if (tz) setTimeZone(tz)
        } catch {
          /* keep current */
        }
        setManualTz(false)
      },
      () => {
        setGeo({ status: 'denied' })
        setManualTz(true)
        setTimeZone(DEFAULT_TIMEZONE)
      },
      { enableHighAccuracy: false, timeout: 12_000, maximumAge: 600_000 },
    )
  }, [])

  useEffect(() => {
    requestGeo()
  }, [requestGeo])

  useEffect(() => {
    const tick = () => setArrival(getArrivalStatus(timeZone))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [timeZone])

  return {
    timeZone,
    setTimeZone,
    manualTz,
    geo,
    arrival,
    requestGeo,
  }
}