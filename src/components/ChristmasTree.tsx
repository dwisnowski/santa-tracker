import { useId, useMemo, useSyncExternalStore } from 'react'

type Props = { className?: string; size?: number }

const ORNAMENTS = [
  { cx: 28, cy: 30, r: 2.8, color: '#f0435a', delay: 0, duration: 1.3 },
  { cx: 44, cy: 26, r: 2.6, color: '#e8b84a', delay: 0.2, duration: 1.6 },
  { cx: 36, cy: 38, r: 2.8, color: '#f4ead8', delay: 0.45, duration: 1.2 },
  { cx: 22, cy: 44, r: 2.5, color: '#3dba6a', delay: 0.15, duration: 1.8 },
  { cx: 50, cy: 42, r: 2.5, color: '#f3d48a', delay: 0.55, duration: 1.4 },
  { cx: 32, cy: 52, r: 3, color: '#c41e3a', delay: 0.35, duration: 1.5 },
  { cx: 42, cy: 50, r: 2.6, color: '#e8b84a', delay: 0.7, duration: 1.1 },
  { cx: 36, cy: 58, r: 2.8, color: '#f4ead8', delay: 0.25, duration: 1.7 },
] as const

/** Mini string segments (bulbs on a wire) per tree tier */
const STRING_ROWS = [
  { y: 34, x1: 24, x2: 48, bulbs: 4 },
  { y: 48, x1: 18, x2: 54, bulbs: 5 },
  { y: 62, x1: 26, x2: 46, bulbs: 3 },
] as const

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

function getReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function bulbStyle(reduced: boolean, delay: number, duration: number) {
  if (reduced) return undefined
  return {
    animation: `twinkle ${duration}s ease-in-out ${delay}s infinite`,
  } as const
}

export function ChristmasTree({ className = '', size = 72 }: Props) {
  const reduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false)
  const uid = useId().replace(/:/g, '')
  const glowId = `tree-glow-${uid}`

  const stringBulbs = useMemo(() => {
    const items: { cx: number; cy: number; color: string; delay: number; duration: number }[] = []
    STRING_ROWS.forEach((row, rowIdx) => {
      for (let i = 0; i < row.bulbs; i++) {
        const t = i / Math.max(1, row.bulbs - 1)
        const cx = row.x1 + t * (row.x2 - row.x1)
        items.push({
          cx,
          cy: row.y,
          color: ['#f0435a', '#e8b84a', '#3dba6a', '#f4ead8'][ (rowIdx + i) % 4 ],
          delay: (rowIdx * 0.18 + i * 0.11) % 1.2,
          duration: 1.1 + ((rowIdx + i) % 4) * 0.22,
        })
      }
    })
    return items
  }, [])

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 88"
      className={`${reduced ? '' : 'animate-tree-sway'} shrink-0 ${className}`}
      aria-hidden
    >
      <defs>
        <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="1.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect x="30" y="68" width="12" height="14" rx="2" fill="#5c3d2e" />
      <polygon points="36,8 8,52 64,52" fill="#1f7a45" />
      <polygon points="36,22 14,58 58,58" fill="#165c33" />
      <polygon points="36,36 20,68 52,68" fill="#0f4525" />

      {STRING_ROWS.map((row) => (
        <line
          key={`wire-${row.y}`}
          x1={row.x1}
          y1={row.y}
          x2={row.x2}
          y2={row.y}
          stroke="#2a211c"
          strokeWidth="0.6"
          opacity="0.55"
        />
      ))}

      {stringBulbs.map((b, i) => (
        <g key={`str-${i}`} filter={`url(#${glowId})`}>
          <circle
            cx={b.cx}
            cy={b.cy}
            r={1.6}
            fill={b.color}
            stroke="#2a211c"
            strokeWidth="0.25"
            style={bulbStyle(reduced, b.delay, b.duration)}
          />
          <circle cx={b.cx - 0.45} cy={b.cy - 0.45} r={0.45} fill="#fff" opacity="0.45" />
        </g>
      ))}

      {ORNAMENTS.map((o, i) => (
        <g key={`orn-${i}`} filter={`url(#${glowId})`}>
          <circle
            cx={o.cx}
            cy={o.cy}
            r={o.r}
            fill={o.color}
            stroke="#2a211c"
            strokeWidth="0.35"
            style={bulbStyle(reduced, o.delay, o.duration)}
          />
          <circle cx={o.cx - 0.6} cy={o.cy - 0.6} r={o.r * 0.28} fill="#fff" opacity="0.5" />
        </g>
      ))}

      <polygon points="36,2 33,10 39,10" fill="#e8b84a" />
      <circle
        cx="36"
        cy="4"
        r="2"
        fill="#f3d48a"
        style={bulbStyle(reduced, 0.1, 1.9)}
        filter={`url(#${glowId})`}
      />
    </svg>
  )
}