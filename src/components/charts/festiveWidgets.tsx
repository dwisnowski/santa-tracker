import { motion } from 'framer-motion'
import { useReducedMotion } from './useReducedMotion'

export function CountdownOrnaments({ h, m, s }: { h: number; m: number; s: number }) {
  const reduced = useReducedMotion()
  const items = [
    { label: 'h', value: h },
    { label: 'm', value: m },
    { label: 's', value: s },
  ]
  const colors = ['#c41e3a', '#e8b84a', '#3dba6a']
  return (
    <div className="mb-2 flex justify-center gap-4" aria-hidden>
      {items.map((item, i) => (
        <motion.div
          key={item.label}
          className="flex flex-col items-center"
          animate={reduced ? {} : { rotate: [-3, 3, -3] }}
          transition={{ duration: 2 + i * 0.3, repeat: Infinity }}
        >
          <svg width="36" height="44" viewBox="0 0 36 44">
            <line x1="18" y1="0" x2="18" y2="8" stroke="#b5a89a" strokeWidth="1" />
            <circle cx="18" cy="22" r="12" fill={colors[i]} opacity="0.9" />
            <circle cx="18" cy="22" r="8" fill="none" stroke="#f4ead8" strokeWidth="0.5" opacity="0.5" />
            <text x="18" y="26" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#f4ead8">
              {String(item.value).padStart(2, '0')}
            </text>
          </svg>
          <span className="text-[9px] uppercase text-[#b5a89a]">{item.label}</span>
        </motion.div>
      ))}
    </div>
  )
}

export function GiftBoxIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className="inline shrink-0" aria-hidden>
      <rect x="2" y="6" width="12" height="8" rx="1" fill="#c41e3a" />
      <rect x="6" y="4" width="4" height="10" fill="#e8b84a" />
      <rect x="1" y="5" width="14" height="2" fill="#f3d48a" />
    </svg>
  )
}

const REINDEER_NAMES = [
  'Dasher',
  'Dancer',
  'Prancer',
  'Vixen',
  'Comet',
  'Cupid',
  'Donner',
  'Blitzen',
  'Rudolph',
]

export function ReindeerFaces({ rudolphBeacon }: { rudolphBeacon: boolean }) {
  return (
    <div className="mb-2 flex flex-wrap justify-center gap-1" aria-hidden>
      {REINDEER_NAMES.map((name, i) => {
        const isRudy = name === 'Rudolph'
        const noseOn = isRudy && rudolphBeacon
        return (
          <div key={name} title={name} className="flex flex-col items-center">
            <svg width="28" height="24" viewBox="0 0 28 24">
              <ellipse cx="14" cy="12" rx="8" ry="7" fill="#c08457" />
              {i < 8 && (
                <>
                  <line x1="4" y1="8" x2="0" y2="4" stroke="#5c3d2e" strokeWidth="1.5" />
                  <line x1="24" y1="8" x2="28" y2="4" stroke="#5c3d2e" strokeWidth="1.5" />
                </>
              )}
              {isRudy && (
                <circle
                  cx="14"
                  cy="16"
                  r="3"
                  fill={noseOn ? '#f0435a' : '#2a211c'}
                  style={noseOn ? { filter: 'drop-shadow(0 0 2px #f0435a)' } : undefined}
                />
              )}
              {!isRudy && <circle cx="14" cy="15" r="1.5" fill="#2a211c" />}
            </svg>
          </div>
        )
      })}
    </div>
  )
}