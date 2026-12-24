import { OrbitControls, Stars, useTexture } from '@react-three/drei'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useCallback, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { FlightMode } from '../lib/christmasCalendar'
import type { LatLng } from '../lib/geo'
import { nearestCityName } from '../lib/flightPath'
import { latLngToVector3, vector3ToLatLng } from '../lib/latLng3d'

type SceneProps = {
  position: LatLng
  trail: LatLng[]
  nextCity: LatLng
  mode: FlightMode
  paused: boolean
  onPing: (label: string) => void
}

const GRATICULE_RADIUS = 1.004
const GRATICULE_STEP_DEG = 30

function Graticule() {
  const lines = useMemo(() => {
    const material = new THREE.LineBasicMaterial({
      color: '#e8b84a',
      transparent: true,
      opacity: 0.14,
    })
    const group: THREE.Line[] = []

    for (let lat = -60; lat <= 60; lat += GRATICULE_STEP_DEG) {
      const pts: THREE.Vector3[] = []
      for (let lng = -180; lng <= 180; lng += 3) {
        pts.push(latLngToVector3(lat, lng, GRATICULE_RADIUS))
      }
      group.push(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), material))
    }

    for (let lng = -180; lng < 180; lng += GRATICULE_STEP_DEG) {
      const pts: THREE.Vector3[] = []
      for (let lat = -90; lat <= 90; lat += 3) {
        pts.push(latLngToVector3(lat, lng, GRATICULE_RADIUS))
      }
      group.push(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), material))
    }

    return group
  }, [])

  return (
    <group>
      {lines.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
    </group>
  )
}

function Earth({
  position,
  trail,
  nextCity,
  mode,
  paused,
  onPing,
}: SceneProps) {
  const earthRef = useRef<THREE.Mesh>(null)
  const sleighRef = useRef<THREE.Group>(null)
  const [dayMap, nightMap] = useTexture(['/earth-day.jpg', '/earth-night.jpg'])
  const { camera } = useThree()
  const dragging = useRef(false)
  const idleTimer = useRef(0)

  const trailLine = useMemo(() => {
    const pts = trail.map((p) => latLngToVector3(p.lat, p.lng, 1.01))
    const geom = new THREE.BufferGeometry().setFromPoints(pts)
    const mat = new THREE.LineBasicMaterial({
      color: '#fbbf24',
      transparent: true,
      opacity: 0.75,
    })
    return new THREE.Line(geom, mat)
  }, [trail])

  const sleighPos = useMemo(
    () => latLngToVector3(position.lat, position.lng, 1.03),
    [position.lat, position.lng],
  )
  const nextPos = useMemo(
    () => latLngToVector3(nextCity.lat, nextCity.lng, 1.02),
    [nextCity.lat, nextCity.lng],
  )

  useFrame((_, delta) => {
    if (!earthRef.current || !sleighRef.current) return
    sleighRef.current.position.copy(sleighPos)
    sleighRef.current.lookAt(0, 0, 0)
    sleighRef.current.rotateX(Math.PI / 2)

    if (!dragging.current && !paused && mode !== 'COUNTDOWN') {
      idleTimer.current += delta
      if (idleTimer.current > 1.5) {
        const target = sleighPos.clone().normalize()
        const camPos = camera.position.clone().normalize()
        const axis = new THREE.Vector3().crossVectors(camPos, target)
        if (axis.lengthSq() > 1e-6) {
          axis.normalize()
          const angle = camPos.angleTo(target) * 0.02
          camera.position.applyAxisAngle(axis, angle)
          camera.lookAt(0, 0, 0)
        }
      }
    }
  })

  const handlePointerDown = () => {
    dragging.current = true
    idleTimer.current = 0
  }
  const handlePointerUp = () => {
    dragging.current = false
    idleTimer.current = 0
  }

  const onSphereClick = useCallback(
    (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation()
      const { lat, lng } = vector3ToLatLng(e.point)
      onPing(nearestCityName(lat, lng))
    },
    [onPing],
  )

  return (
    <>
      <ambientLight intensity={0.48} color="#f3d48a" />
      <directionalLight position={[5, 3, 5]} intensity={1.05} />
      <directionalLight position={[-4, -2, -3]} intensity={0.35} color="#3dba6a" />
      <hemisphereLight args={['#1f7a45', '#1a1614', 0.55]} />
      <Stars radius={80} depth={40} count={1200} factor={3} saturation={0} fade speed={0.5} />

      <mesh ref={earthRef} onClick={onSphereClick}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          map={dayMap}
          color="#0a1524"
          emissiveMap={nightMap}
          emissive="#ffcc7a"
          emissiveIntensity={1.85}
          bumpMap={dayMap}
          bumpScale={0.045}
          roughness={0.88}
          metalness={0.04}
        />
      </mesh>

      <Graticule />

      <mesh scale={1.015}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshBasicMaterial
          color="#3dba6a"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </mesh>

      <primitive object={trailLine} />

      <mesh position={nextPos}>
        <sphereGeometry args={[0.018, 12, 12]} />
        <meshBasicMaterial color="#34d399" />
      </mesh>

      <group ref={sleighRef} position={sleighPos}>
        <mesh>
          <sphereGeometry args={[0.025, 16, 16]} />
          <meshBasicMaterial color="#fde047" />
        </mesh>
        <pointLight intensity={0.8} distance={0.4} color="#fbbf24" />
      </group>

      <OrbitControls
        enablePan={false}
        minDistance={1.6}
        maxDistance={3.2}
        rotateSpeed={0.45}
        onStart={handlePointerDown}
        onEnd={handlePointerUp}
      />
    </>
  )
}

export function GlobeScene(props: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 2.2], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%', display: 'block' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
      }}
    >
      <Earth {...props} />
    </Canvas>
  )
}