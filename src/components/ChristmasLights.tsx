import { useMemo, useSyncExternalStore } from 'react'

const BULB_COLORS = ['#c41e3a', '#e8b84a', '#3dba6a', '#f4ead8', '#f0435a', '#f3d48a']
const BULB_COUNT = 22

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

function getReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function ChristmasLights() {
  const reduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false)
  const bulbs = useMemo(
    () =>
      Array.from({ length: BULB_COUNT }, (_, i) => ({
        id: i,
        color: BULB_COLORS[i % BULB_COLORS.length],
        delay: i * 0.12,
        duration: 1.2 + (i % 5) * 0.24,
      })),
    [],
  )

  return (
    <div className="pointer-events-none relative z-30 h-8 w-full shrink-0" aria-hidden>
      <svg className="absolute inset-x-0 top-1 h-5 w-full" viewBox="0 0 1200 20" preserveAspectRatio="none">
        <path d="M0 4 Q600 18 1200 4" fill="none" stroke="#3f6b4a" strokeWidth="2" />
      </svg>
      <ul className="absolute inset-x-0 top-0 flex justify-between px-2 sm:px-8">
        {bulbs.map((b) => (
          <li
            key={b.id}
            className="mt-0.5 h-2.5 w-2.5 rounded-full"
            style={{
              backgroundColor: b.color,
              boxShadow: `0 0 8px 2px ${b.color}`,
              animation: reduced ? undefined : `twinkle ${b.duration}s ease-in-out ${b.delay}s infinite`,
            }}
          />
        ))}
      </ul>
    </div>
  )
}