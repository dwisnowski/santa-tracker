import { motion } from 'framer-motion'
import { useReducedMotion } from './useReducedMotion'

function WidgetFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-0.5 rounded-lg border border-[#3f6b4a]/40 bg-[#1b3326]/50 p-1.5">
      <div className="h-[52px] w-full flex items-center justify-center">{children}</div>
      <span className="text-center text-[8px] uppercase tracking-wide text-[#b5a89a]">{label}</span>
    </div>
  )
}

export function SpeedGauge({ mph }: { mph: number }) {
  const pct = Math.min(1, Math.max(0, (mph - 1500) / 3000))
  const angle = -120 + pct * 240
  return (
    <WidgetFrame label="Speed">
      <svg width="56" height="44" viewBox="0 0 56 44" aria-hidden>
        <path d="M8 38 A22 22 0 0 1 48 38" fill="none" stroke="#c41e3a" strokeWidth="4" strokeLinecap="round" />
        <path d="M10 38 A20 20 0 0 1 46 38" fill="none" stroke="#f7f4ef" strokeWidth="1" opacity="0.4" />
        <g transform={`rotate(${angle} 28 38)`}>
          <line x1="28" y1="38" x2="28" y2="18" stroke="#e8b84a" strokeWidth="2" strokeLinecap="round" />
        </g>
        <circle cx="28" cy="38" r="3" fill="#e8b84a" />
      </svg>
    </WidgetFrame>
  )
}

export function AltitudeSky({ altitudeFt }: { altitudeFt: number }) {
  const reduced = useReducedMotion()
  const pct = Math.min(1, Math.max(0, (altitudeFt - 800) / 44000))
  const y = 36 - pct * 26
  return (
    <WidgetFrame label="Altitude">
      <svg width="48" height="44" viewBox="0 0 48 44" aria-hidden>
        <rect x="0" y="0" width="48" height="44" rx="4" fill="#0f1a2e" />
        {[6, 14, 22].map((s) => (
          <circle key={s} cx={s * 3} cy={8} r="0.8" fill="#f7f4ef" opacity="0.6" />
        ))}
        <motion.g
          animate={reduced ? {} : { y: [0, -1, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <polygon points={`${24},${y} ${18},${y + 8} ${30},${y + 8}`} fill="#e8b84a" />
          <rect x="20" y={y + 6} width="8" height="3" fill="#c41e3a" rx="1" />
        </motion.g>
      </svg>
    </WidgetFrame>
  )
}

export function CompassRose({ heading }: { heading: number }) {
  return (
    <WidgetFrame label="Heading">
      <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden>
        <circle cx="22" cy="22" r="20" fill="#1b3326" stroke="#3f6b4a" strokeWidth="1" />
        <text x="22" y="8" textAnchor="middle" fontSize="6" fill="#e8b84a">
          N
        </text>
        <g transform={`rotate(${heading} 22 22)`}>
          <polygon points="22,10 18,26 22,22 26,26" fill="#c41e3a" />
          <polygon points="22,34 18,22 22,26 26,22" fill="#b5a89a" />
        </g>
        <circle cx="22" cy="22" r="2" fill="#e8b84a" />
      </svg>
    </WidgetFrame>
  )
}

export function NorthPoleClock({ santaTimeUtc }: { santaTimeUtc: string }) {
  const match = santaTimeUtc.match(/(\d{2}):(\d{2})/)
  const h = match ? Number(match[1]) % 12 : 0
  const m = match ? Number(match[2]) : 0
  const hourAngle = (h + m / 60) * 30
  const minAngle = m * 6
  return (
    <WidgetFrame label="NP time">
      <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden>
        <circle cx="22" cy="22" r="18" fill="#14261c" stroke="#e8b84a" strokeWidth="1.5" />
        <g transform={`rotate(${hourAngle} 22 22)`}>
          <line x1="22" y1="22" x2="22" y2="12" stroke="#f4ead8" strokeWidth="2" strokeLinecap="round" />
        </g>
        <g transform={`rotate(${minAngle} 22 22)`}>
          <line x1="22" y1="22" x2="22" y2="9" stroke="#c41e3a" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        <circle cx="22" cy="22" r="1.5" fill="#e8b84a" />
      </svg>
    </WidgetFrame>
  )
}

export function GiftBurst({ presentsPerSec }: { presentsPerSec: number }) {
  const reduced = useReducedMotion()
  const dur = Math.max(0.25, 1.8 - (presentsPerSec - 1800) / 5000)
  return (
    <WidgetFrame label="Presents/s">
      <motion.svg
        width="48"
        height="44"
        viewBox="0 0 48 44"
        aria-hidden
        animate={reduced ? {} : { scale: [1, 1.06, 1] }}
        transition={{ duration: dur, repeat: Infinity }}
      >
        <rect x="8" y="18" width="14" height="12" rx="2" fill="#c41e3a" />
        <rect x="12" y="14" width="6" height="16" fill="#e8b84a" />
        <rect x="26" y="22" width="12" height="10" rx="2" fill="#3dba6a" />
        <rect x="29" y="18" width="6" height="14" fill="#e8b84a" />
        <rect x="18" y="4" width="6" height="6" rx="1" fill="#f3d48a" />
      </motion.svg>
    </WidgetFrame>
  )
}

export function RudolphNose({ on }: { on: boolean }) {
  const reduced = useReducedMotion()
  return (
    <WidgetFrame label="Rudolph">
      <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden>
        <circle cx="22" cy="18" r="10" fill="#c08457" />
        <circle cx="16" cy="16" r="1.5" fill="#2a211c" />
        <circle cx="28" cy="16" r="1.5" fill="#2a211c" />
        <motion.circle
          cx="22"
          cy="24"
          r="4"
          fill={on ? '#f0435a' : '#2a211c'}
          animate={reduced || !on ? {} : { opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          style={on ? { filter: 'drop-shadow(0 0 4px #f0435a)' } : undefined}
        />
      </svg>
    </WidgetFrame>
  )
}

export function EtaSleigh({ etaMin }: { etaMin: number }) {
  const pct = 1 - (etaMin - 1) / 11
  const x = 6 + pct * 28
  return (
    <WidgetFrame label="ETA dash">
      <svg width="48" height="44" viewBox="0 0 48 44" aria-hidden>
        <rect x="34" y="20" width="10" height="12" fill="#5c3d2e" />
        <polygon points="39,12 32,20 46,20" fill="#c41e3a" />
        <line x1="4" y1="32" x2="44" y2="32" stroke="#3f6b4a" strokeWidth="1" />
        <g transform={`translate(${x} 0)`}>
          <polygon points="6,28 2,32 10,32" fill="#e8b84a" />
          <rect x="3" y="26" width="6" height="2" fill="#c41e3a" />
        </g>
      </svg>
    </WidgetFrame>
  )
}