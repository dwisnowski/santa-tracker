import * as THREE from 'three'

export function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = THREE.MathUtils.degToRad(90 - lat)
  const theta = THREE.MathUtils.degToRad(lng + 180)
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  )
}

export function vector3ToLatLng(v: THREE.Vector3): { lat: number; lng: number } {
  const u = v.clone().normalize()
  const lat = 90 - THREE.MathUtils.radToDeg(Math.acos(Math.min(1, Math.max(-1, u.y))))
  let lng = THREE.MathUtils.radToDeg(Math.atan2(u.z, -u.x)) - 180
  if (lng > 180) lng -= 360
  if (lng < -180) lng += 360
  return { lat, lng }
}