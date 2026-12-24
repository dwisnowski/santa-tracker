import { motion } from 'framer-motion'
import { useReducedMotion } from './useReducedMotion'

type TileProps = {
  label: string
  value: string
  children: React.ReactNode
  compact?: boolean
}

export function StatIconTile({ label, value, children, compact }: TileProps) {
  return (
    <div className="rounded border border-[#3f6b4a]/50 bg-[#1b3326]/60 px-2 py-1.5">
      <div className="mb-1 flex h-10 items-center justify-center">{children}</div>
      <p
        className={`uppercase tracking-wide text-[#b5a89a] ${compact ? 'text-[9px]' : 'text-[10px]'}`}
      >
        {label}
      </p>
      <p className={`font-mono text-[#f4ead8] ${compact ? 'text-xs' : 'text-sm'}`}>{value}</p>
    </div>
  )
}

export function StockingFill({ fill }: { fill: number }) {
  const pct = Math.min(1, Math.max(0, fill))
  const h = pct * 28
  return (
    <svg width="32" height="40" viewBox="0 0 32 40" aria-hidden>
      <path
        d="M8 4 H24 V22 Q24 36 16 38 Q8 36 8 22 Z"
        fill="#14261c"
        stroke="#c41e3a"
        strokeWidth="1"
      />
      <rect x="7" y="2" width="18" height="5" rx="1" fill="#f4ead8" />
      <motion.rect
        x="9"
        y={36 - h}
        width="14"
        height={h}
        fill="#c41e3a"
        initial={false}
        animate={{ y: 36 - h, height: h }}
        transition={{ duration: 0.4 }}
        rx="1"
      />
    </svg>
  )
}

export function TreeGrove({ litCount }: { litCount: number }) {
  const n = Math.min(5, Math.max(0, litCount))
  return (
    <svg width="64" height="36" viewBox="0 0 64 36" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${4 + i * 12} 4)`}>
          <polygon points="6,2 1,14 11,14" fill={i < n ? '#1f7a45' : '#2a211c'} />
          <circle cx="6" cy="10" r="1.2" fill={i < n ? '#e8b84a' : '#3f6b4a'} />
        </g>
      ))}
    </svg>
  )
}

export function RooftopSleigh() {
  return (
    <svg width="48" height="36" viewBox="0 0 48 36" aria-hidden>
      <rect x="8" y="18" width="32" height="14" fill="#5c3d2e" />
      <polygon points="24,8 16,18 32,18" fill="#c41e3a" />
      <polygon points="30,14 38,16 32,18" fill="#e8b84a" />
      <rect x="28" y="16" width="8" height="3" fill="#c41e3a" />
    </svg>
  )
}

export function WorldFlags({ countries, max = 195 }: { countries: number; max?: number }) {
  const pct = Math.min(1, countries / max)
  const r = 17
  const c = 2 * Math.PI * r
  const dash = pct * c
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
      <circle cx="20" cy="20" r={r} fill="#1b3326" stroke="#3f6b4a" strokeWidth="1" />
      <circle
        cx="20"
        cy="20"
        r={r - 4}
        fill="none"
        stroke="#3dba6a"
        strokeWidth="8"
        strokeDasharray={`${dash} ${c}`}
        transform="rotate(-90 20 20)"
        strokeLinecap="butt"
      />
    </svg>
  )
}

export function TimezoneWheel({ cleared, total = 24 }: { cleared: number; total?: number }) {
  const wedges = Array.from({ length: total }, (_, i) => {
    const a1 = ((i / total) * 360 - 90) * (Math.PI / 180)
    const a2 = (((i + 1) / total) * 360 - 90) * (Math.PI / 180)
    const r = 16
    const cx = 20
    const cy = 20
    const x1 = cx + r * Math.cos(a1)
    const y1 = cy + r * Math.sin(a1)
    const x2 = cx + r * Math.cos(a2)
    const y2 = cy + r * Math.sin(a2)
    return (
      <path
        key={i}
        d={`M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2} Z`}
        fill={i < cleared ? '#e8b84a' : '#2a211c'}
        stroke="#14261c"
        strokeWidth="0.3"
      />
    )
  })
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
      {wedges}
      <circle cx="20" cy="20" r="5" fill="#14261c" />
    </svg>
  )
}

export function WeatherBypass({ count }: { count: number }) {
  const reduced = useReducedMotion()
  return (
    <div className="relative">
      <motion.svg
        width="44"
        height="36"
        viewBox="0 0 44 36"
        aria-hidden
        animate={reduced ? {} : { y: [0, -2, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <ellipse cx="22" cy="14" rx="14" ry="8" fill="#b5a89a" opacity="0.7" />
        <polygon points="26,20 30,28 22,28" fill="#e8b84a" />
        <line x1="18" y1="22" x2="14" y2="30" stroke="#f3d48a" strokeWidth="1.5" />
      </motion.svg>
      <span className="absolute -right-1 -top-1 rounded-full bg-[#c41e3a] px-1 font-mono text-[9px] text-[#f4ead8]">
        {count}
      </span>
    </div>
  )
}

export function HomesRemainingIcon() {
  return (
    <svg width="40" height="36" viewBox="0 0 40 36" aria-hidden>
      <circle cx="12" cy="12" r="6" fill="#3dba6a" opacity="0.5" />
      <circle cx="28" cy="14" r="5" fill="#3dba6a" opacity="0.35" />
      <circle cx="20" cy="24" r="7" fill="#2a211c" stroke="#3f6b4a" strokeWidth="1" strokeDasharray="2 2" />
      <text x="20" y="26" textAnchor="middle" fontSize="8" fill="#b5a89a">
        …
      </text>
    </svg>
  )
}

export function HomesVisitedIcon({ share }: { share: number }) {
  return (
    <svg width="40" height="36" viewBox="0 0 40 36" aria-hidden>
      <rect x="6" y="14" width="10" height="14" fill="#c41e3a" />
      <rect x="20" y="10" width="12" height="18" fill="#c41e3a" />
      <rect x="8" y="20" width="4" height="4" fill="#f3d48a" />
      <rect x="24" y="16" width="4" height="4" fill="#f3d48a" />
      <rect x="4" y="28" width="32" height="3" fill="#3dba6a" opacity={0.3 + share * 0.7} />
    </svg>
  )
}