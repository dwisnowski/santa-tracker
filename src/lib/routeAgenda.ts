import {
  WAYPOINTS,
  estimateProgressForLatLng,
  missionProgressAtWaypointIndex,
  nextWaypointIndex,
} from './flightPath'

export type AgendaStop = {
  name: string
  status: 'next' | 'upcoming' | 'home'
}

export type HomeAgendaTarget = {
  lat: number
  lng: number
  label: string
}

/** High-level stops still ahead on tonight’s westbound orbit, ending at the viewer’s delivery. */
export function buildRouteAgenda(progress: number, home: HomeAgendaTarget): AgendaStop[] {
  const p = ((progress % 1) + 1) % 1
  const homeProg = estimateProgressForLatLng(home.lat, home.lng)
  const homeLabel = home.label
  const startIdx = nextWaypointIndex(p)

  const cities: AgendaStop[] = []
  for (let i = startIdx; i < WAYPOINTS.length - 1; i++) {
    const wp = WAYPOINTS[i]
    const arrive = missionProgressAtWaypointIndex(i)
    if (arrive <= p + 0.0002) continue
    if (arrive >= homeProg - 0.002) break
    const last = cities[cities.length - 1]
    if (last && last.name === wp.name) continue
    cities.push({
      name: wp.name,
      status: cities.length === 0 ? 'next' : 'upcoming',
    })
  }

  if (cities.length === 0 && p < homeProg - 0.01) {
    cities.push({ name: 'En route to your sector', status: 'next' })
  }

  cities.push({ name: homeLabel, status: 'home' })
  return cities
}