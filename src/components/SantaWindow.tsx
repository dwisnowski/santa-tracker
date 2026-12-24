import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import type { FlightMode } from '../lib/christmasCalendar'
import { useReducedMotion } from './charts/useReducedMotion'

type ActivityId =
  | 'list'
  | 'chimney'
  | 'roof-off'
  | 'landing'
  | 'cookie'
  | 'milk'
  | 'fly'
  | 'stocking'
  | 'wave'

type Activity = {
  id: ActivityId
  caption: (city: string) => string
}

const LIVE_ACTIVITIES: Activity[] = [
  { id: 'fly', caption: (city) => `Flying toward ${city} with the reindeer` },
  { id: 'landing', caption: () => 'Landing softly on a snowy rooftop' },
  { id: 'roof-off', caption: () => 'Lifting the roof with the reindeer team' },
  { id: 'chimney', caption: () => 'Sliding down the chimney with a sack of gifts' },
  { id: 'list', caption: () => 'Checking the nice list twice' },
  { id: 'stocking', caption: () => 'Tucking presents into a stocking' },
  { id: 'cookie', caption: () => 'Munching a thank-you cookie' },
  { id: 'milk', caption: () => 'Sipping a glass of milk' },
  { id: 'wave', caption: (city) => `Waving goodbye over ${city}` },
]

const COUNTDOWN_ACTIVITIES: Activity[] = [
  { id: 'list', caption: () => 'Checking the nice list at the North Pole' },
  { id: 'fly', caption: () => 'Harnessing the reindeer for launch' },
  { id: 'cookie', caption: () => 'Fueling up on cookies before takeoff' },
  { id: 'milk', caption: () => 'A warm mug of cocoa before the big night' },
]

type Props = {
  mode: FlightMode
  paused: boolean
  nextCityName: string
  cookiesConsumed: number
  milkLiters: number
}

export function SantaWindow({
  mode,
  paused,
  nextCityName,
  cookiesConsumed,
  milkLiters,
}: Props) {
  const reduced = useReducedMotion()
  const playlist = mode === 'COUNTDOWN' ? COUNTDOWN_ACTIVITIES : LIVE_ACTIVITIES
  const [index, setIndex] = useState(0)

  useEffect(() => {
    setIndex(0)
  }, [mode])

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % playlist.length)
    }, 6500)
    return () => window.clearInterval(id)
  }, [paused, playlist.length])

  const activity = playlist[index % playlist.length]
  const caption = activity.caption(nextCityName)

  const cookieHint = useMemo(() => {
    if (cookiesConsumed < 1000) return null
    return `${cookiesConsumed.toLocaleString()} cookies enjoyed so far`
  }, [cookiesConsumed])

  return (
    <section
      className="rounded-lg border border-[#3f6b4a] bg-[#14261c]/90 p-3"
      aria-live="polite"
      aria-label="Santa activity window"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="font-mono text-xs tracking-wider text-[#e8b84a]">SANTA WINDOW</h2>
        <span className="font-mono text-[10px] text-[#b5a89a]">
          {paused ? 'PAUSED' : mode === 'COUNTDOWN' ? 'NORTH POLE' : 'LIVE PEEK'}
        </span>
      </div>

      <div className="relative overflow-hidden rounded-xl border-4 border-[#5c3d2e] bg-[#0f1a2e] shadow-[inset_0_0_24px_rgba(0,0,0,0.45)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-3 bg-gradient-to-b from-[#f7f4ef]/25 to-transparent" />

        <div className="relative aspect-[16/10] w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activity.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.35 }}
            >
              <ActivityScene id={activity.id} reduced={reduced} paused={paused} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-2 text-sm text-[#f4ead8]">{caption}</p>
      {cookieHint && activity.id === 'cookie' && (
        <p className="mt-0.5 font-mono text-[10px] text-[#b5a89a]">{cookieHint}</p>
      )}
      {activity.id === 'milk' && (
        <p className="mt-0.5 font-mono text-[10px] text-[#b5a89a]">
          Milk tally: {milkLiters.toLocaleString()} L
        </p>
      )}
    </section>
  )
}

function ActivityScene({
  id,
  reduced,
  paused,
}: {
  id: ActivityId
  reduced: boolean
  paused: boolean
}) {
  const animate = !reduced && !paused

  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2744" />
          <stop offset="100%" stopColor="#0f1a2e" />
        </linearGradient>
        <linearGradient id="warmRoom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d2a1f" />
          <stop offset="100%" stopColor="#221810" />
        </linearGradient>
      </defs>

      {(id === 'fly' || id === 'landing' || id === 'wave' || id === 'roof-off') && (
        <rect width="320" height="200" fill="url(#nightSky)" />
      )}
      {(id === 'chimney' || id === 'list' || id === 'stocking' || id === 'cookie' || id === 'milk') && (
        <rect width="320" height="200" fill="url(#warmRoom)" />
      )}

      {/* Stars */}
      {(id === 'fly' || id === 'landing' || id === 'wave' || id === 'roof-off') &&
        [
          [30, 24],
          [80, 40],
          [140, 18],
          [200, 36],
          [260, 22],
          [290, 48],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.4" fill="#f7f4ef" opacity="0.7" />
        ))}

      {id === 'fly' && <FlyScene animate={animate} />}
      {id === 'landing' && <LandingScene animate={animate} />}
      {id === 'roof-off' && <RoofOffScene animate={animate} />}
      {id === 'chimney' && <ChimneyScene animate={animate} />}
      {id === 'list' && <ListScene animate={animate} />}
      {id === 'stocking' && <StockingScene animate={animate} />}
      {id === 'cookie' && <CookieScene animate={animate} />}
      {id === 'milk' && <MilkScene animate={animate} />}
      {id === 'wave' && <WaveScene animate={animate} />}
    </svg>
  )
}

function SantaFigure({
  x,
  y,
  scale = 1,
  armWave = false,
  animate = true,
}: {
  x: number
  y: number
  scale?: number
  armWave?: boolean
  animate?: boolean
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Body */}
      <ellipse cx="0" cy="28" rx="16" ry="18" fill="#c41e3a" />
      <rect x="-14" y="18" width="28" height="6" fill="#2a211c" />
      <rect x="-3" y="18" width="6" height="6" fill="#e8b84a" />
      {/* Head */}
      <circle cx="0" cy="6" r="12" fill="#f0c9a0" />
      <ellipse cx="0" cy="12" rx="11" ry="8" fill="#f7f4ef" />
      <circle cx="-4" cy="4" r="1.4" fill="#2a211c" />
      <circle cx="4" cy="4" r="1.4" fill="#2a211c" />
      <ellipse cx="0" cy="8" rx="2" ry="1.4" fill="#e8a0a0" />
      {/* Hat */}
      <polygon points="-12,0 0,-16 12,0" fill="#c41e3a" />
      <rect x="-13" y="-1" width="26" height="4" rx="1" fill="#f7f4ef" />
      <circle cx="0" cy="-16" r="3" fill="#f7f4ef" />
      {/* Arms */}
      <motion.g
        animate={armWave && animate ? { rotate: [0, 18, -8, 0] } : { rotate: 0 }}
        transition={{ duration: 1.2, repeat: armWave && animate ? Infinity : 0 }}
        style={{ transformOrigin: '12px 22px' }}
      >
        <line x1="12" y1="22" x2="24" y2="14" stroke="#c41e3a" strokeWidth="5" strokeLinecap="round" />
        <circle cx="24" cy="14" r="3" fill="#f0c9a0" />
      </motion.g>
      <line x1="-12" y1="22" x2="-22" y2="30" stroke="#c41e3a" strokeWidth="5" strokeLinecap="round" />
      {/* Boots */}
      <rect x="-12" y="42" width="9" height="6" rx="2" fill="#2a211c" />
      <rect x="3" y="42" width="9" height="6" rx="2" fill="#2a211c" />
    </g>
  )
}

function Reindeer({
  x,
  y,
  scale = 1,
  rudolph = false,
  animate = false,
  delay = 0,
  pose = 'stand',
}: {
  x: number
  y: number
  scale?: number
  rudolph?: boolean
  animate?: boolean
  delay?: number
  pose?: 'stand' | 'fly'
}) {
  const coat = rudolph ? '#c48a52' : '#b57945'
  const shade = '#8f5a32'
  const antler = '#5a3a22'
  const flying = pose === 'fly'

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <motion.g
        animate={animate ? { y: [0, -1.8, 0] } : undefined}
        transition={{ duration: 0.72, repeat: Infinity, delay, ease: 'easeInOut' }}
      >
        <ellipse cx="-21" cy="-1" rx="4.2" ry="3.4" fill="#ead7b4" />

        {flying ? (
          <>
            <path
              d="M-10 5 C-18 7 -24 9 -28 11"
              fill="none"
              stroke={shade}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M-4 6 C-12 10 -18 13 -22 16"
              fill="none"
              stroke={coat}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <ellipse cx="-28.4" cy="11.4" rx="2.3" ry="1.3" fill="#2a211c" />
            <ellipse cx="-22.4" cy="16.4" rx="2.3" ry="1.3" fill="#2a211c" />
          </>
        ) : (
          <>
            <path
              d="M-11 6 C-14 12 -16 16 -15 20"
              fill="none"
              stroke={shade}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M-5 7 C-4 13 -3 17 -1 20"
              fill="none"
              stroke={coat}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <ellipse cx="-15.5" cy="20.5" rx="2.4" ry="1.3" fill="#2a211c" />
            <ellipse cx="-0.4" cy="20.5" rx="2.4" ry="1.3" fill="#2a211c" />
          </>
        )}

        <ellipse cx="0" cy="0" rx="17.5" ry="10" fill={coat} />
        <ellipse cx="1" cy="3.2" rx="12" ry="5.4" fill="#d4a574" opacity="0.5" />

        {flying ? (
          <>
            <path
              d="M8 5 C16 6 22 6 27 8"
              fill="none"
              stroke={shade}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M4 6 C12 10 18 13 23 16"
              fill="none"
              stroke={coat}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <ellipse cx="27.6" cy="8.4" rx="2.3" ry="1.3" fill="#2a211c" />
            <ellipse cx="23.6" cy="16.4" rx="2.3" ry="1.3" fill="#2a211c" />
          </>
        ) : (
          <>
            <path
              d="M7 6 C10 12 12 16 14 20"
              fill="none"
              stroke={shade}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M3 7 C5 13 7 17 9 20"
              fill="none"
              stroke={coat}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <ellipse cx="14.6" cy="20.5" rx="2.4" ry="1.3" fill="#2a211c" />
            <ellipse cx="9.6" cy="20.5" rx="2.4" ry="1.3" fill="#2a211c" />
          </>
        )}

        <path
          d="M11 -3 C15 -8 17 -12 18 -16"
          fill="none"
          stroke={coat}
          strokeWidth="8.5"
          strokeLinecap="round"
        />

        <ellipse cx="22.5" cy="-17" rx="8.2" ry="7.1" fill={coat} />
        <ellipse cx="30.5" cy="-13.5" rx="6.8" ry="4.3" fill="#d7b089" />
        {rudolph ? (
          <>
            <circle cx="36" cy="-13.5" r="4.2" fill="#f0435a" opacity="0.28" />
            <circle cx="36" cy="-13.5" r="2.5" fill="#ff3b5c" />
          </>
        ) : (
          <ellipse cx="36" cy="-13.5" rx="2.3" ry="1.8" fill="#2a211c" />
        )}
        <circle cx="24.2" cy="-18.6" r="2.2" fill="#f7f4ef" />
        <circle cx="24.8" cy="-18.5" r="1.25" fill="#2a211c" />
        <ellipse cx="17.6" cy="-23.2" rx="2.7" ry="4.4" fill={coat} transform="rotate(-28 17.6 -23.2)" />
        <ellipse cx="17.8" cy="-23" rx="1.3" ry="2.5" fill="#e8b4a0" transform="rotate(-28 17.8 -23)" />

        <g fill="none" stroke={antler} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.2 -23.2 C18.4 -30 15.2 -34.5 11.2 -39" />
          <path d="M16.4 -30.4 L10.2 -32.2" />
          <path d="M13.6 -35.2 L16.8 -40.6" />
          <path d="M23.4 -23.4 C26.2 -30.2 30.4 -34.8 33.2 -40.4" />
          <path d="M28.6 -30.6 L34.8 -31.8" />
          <path d="M31.2 -36.2 L28.4 -41.8" />
        </g>

        <path d="M7 -6 Q11 1 7 8" fill="none" stroke="#c41e3a" strokeWidth="2.1" />
        <circle cx="9.2" cy="1.4" r="1.7" fill="#e8b84a" />
      </motion.g>
    </g>
  )
}

function Sleigh({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M4 18 Q8 28 28 28 Q52 28 58 18" fill="none" stroke="#e8b84a" strokeWidth="2.2" />
      <path d="M0 8 Q6 0 22 2 L54 6 Q62 8 58 18 L8 20 Q0 18 0 8 Z" fill="#c41e3a" />
      <path d="M8 8 Q22 4 48 8" fill="none" stroke="#e8b84a" strokeWidth="2" />
      <rect x="18" y="2" width="16" height="8" rx="2" fill="#1f7a45" />
      <rect x="24" y="-1" width="4" height="12" fill="#e8b84a" />
    </g>
  )
}

function House({ x, y, roofLift = 0 }: { x: number; y: number; roofLift?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="28" width="70" height="42" fill="#5c3d2e" />
      <rect x="28" y="42" width="14" height="28" fill="#3d2a1f" />
      <rect x="10" y="38" width="12" height="10" fill="#f3d48a" opacity="0.85" />
      <rect x="48" y="38" width="12" height="10" fill="#f3d48a" opacity="0.85" />
      <g transform={`translate(0 ${-roofLift})`}>
        <polygon points="-6,30 35,4 76,30" fill="#c41e3a" />
        <rect x="48" y="8" width="10" height="18" fill="#3d2a1f" />
      </g>
      <ellipse cx="35" cy="72" rx="40" ry="4" fill="#f7f4ef" opacity="0.25" />
    </g>
  )
}

function FlyScene({ animate }: { animate: boolean }) {
  return (
    <>
      <ellipse cx="160" cy="175" rx="140" ry="18" fill="#1b3326" opacity="0.5" />
      <motion.g
        animate={animate ? { x: [0, 14, 0], y: [0, -6, 0] } : {}}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Sleigh x={14} y={96} scale={0.88} />
        <SantaFigure x={40} y={74} scale={0.74} animate={animate} />
        <path d="M70 112 C96 108 118 104 132 100" fill="none" stroke="#e8b84a" strokeWidth="1.5" />
        <Reindeer x={112} y={96} scale={0.72} pose="fly" animate={animate} delay={0} />
        <Reindeer x={164} y={88} scale={0.76} pose="fly" animate={animate} delay={0.12} />
        <Reindeer x={218} y={80} scale={0.8} pose="fly" rudolph animate={animate} delay={0.24} />
      </motion.g>
    </>
  )
}

function LandingScene({ animate }: { animate: boolean }) {
  return (
    <>
      <House x={122} y={122} />
      <motion.g
        animate={animate ? { y: [-20, 28, 28], opacity: [0.45, 1, 1] } : { y: 28 }}
        transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2 }}
      >
        <Sleigh x={78} y={88} scale={0.66} />
        <SantaFigure x={98} y={68} scale={0.6} animate={animate} />
        <path d="M120 102 C134 98 146 96 156 94" fill="none" stroke="#e8b84a" strokeWidth="1.4" />
        <Reindeer x={154} y={90} scale={0.52} pose="fly" animate={animate} />
        <Reindeer x={198} y={86} scale={0.54} pose="fly" rudolph animate={animate} delay={0.1} />
      </motion.g>
    </>
  )
}

function RoofOffScene({ animate }: { animate: boolean }) {
  return (
    <>
      <g transform="translate(118 118)">
        <rect x="0" y="18" width="84" height="48" fill="#5c3d2e" />
        <rect x="34" y="34" width="16" height="32" fill="#3d2a1f" />
        <rect x="10" y="28" width="14" height="12" fill="#f3d48a" opacity="0.85" />
        <rect x="60" y="28" width="14" height="12" fill="#f3d48a" opacity="0.85" />
        <ellipse cx="42" cy="68" rx="48" ry="4" fill="#f7f4ef" opacity="0.25" />
      </g>
      <motion.g
        animate={animate ? { y: [8, -16, -16, 8] } : { y: -8 }}
        transition={{ duration: 3.5, repeat: Infinity, times: [0, 0.35, 0.7, 1] }}
      >
        <Reindeer x={78} y={58} scale={0.56} pose="fly" animate={animate} />
        <Reindeer x={128} y={54} scale={0.58} pose="fly" animate={animate} delay={0.1} />
        <Reindeer x={180} y={50} scale={0.6} pose="fly" rudolph animate={animate} delay={0.2} />
        <path d="M86 68 L124 118" fill="none" stroke="#e8b84a" strokeWidth="1.4" />
        <path d="M136 64 L160 110" fill="none" stroke="#e8b84a" strokeWidth="1.4" />
        <path d="M188 60 L196 118" fill="none" stroke="#e8b84a" strokeWidth="1.4" />
        <polygon points="112,136 160,108 208,136" fill="#c41e3a" />
        <rect x="176" y="112" width="12" height="20" fill="#3d2a1f" />
        <rect x="174" y="110" width="16" height="4" fill="#2a211c" />
      </motion.g>
    </>
  )
}

function ChimneyScene({ animate }: { animate: boolean }) {
  return (
    <>
      <rect x="0" y="150" width="320" height="50" fill="#3d2a1f" />
      <rect x="145" y="40" width="30" height="120" fill="#5c3d2e" />
      <rect x="138" y="32" width="44" height="14" fill="#3d2a1f" />
      <rect x="40" y="160" width="50" height="30" fill="#c41e3a" opacity="0.35" />
      <motion.g
        animate={animate ? { y: [-50, 70] } : { y: 20 }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeIn' }}
      >
        <SantaFigure x={160} y={20} scale={0.7} animate={animate} />
        <ellipse cx="178" cy="55" rx="10" ry="12" fill="#1f7a45" />
      </motion.g>
      {/* soot puffs */}
      {animate &&
        [0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={160 + i * 6}
            cy={40}
            r={4}
            fill="#b5a89a"
            animate={{ cy: [40, 10], opacity: [0.6, 0], r: [3, 8] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}
    </>
  )
}

function ListScene({ animate }: { animate: boolean }) {
  return (
    <>
      <rect x="40" y="140" width="240" height="12" fill="#5c3d2e" />
      <SantaFigure x={110} y={95} scale={1} animate={animate} />
      <motion.g
        animate={animate ? { rotate: [-2, 2, -2] } : {}}
        transition={{ duration: 2.5, repeat: Infinity }}
        style={{ transformOrigin: '200px 110px' }}
      >
        <rect x="165" y="70" width="70" height="90" rx="3" fill="#f4ead8" stroke="#e8b84a" strokeWidth="2" />
        <text x="200" y="92" textAnchor="middle" fontSize="10" fill="#c41e3a" fontFamily="sans-serif">
          NICE
        </text>
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={i}
            x1="175"
            y1={105 + i * 10}
            x2="225"
            y2={105 + i * 10}
            stroke="#3f6b4a"
            strokeWidth="2"
          />
        ))}
        <motion.circle
          cx="230"
          cy="100"
          r="3"
          fill="#c41e3a"
          animate={animate ? { cy: [100, 140, 100] } : {}}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.g>
    </>
  )
}

function StockingScene({ animate }: { animate: boolean }) {
  return (
    <>
      <rect x="0" y="0" width="320" height="40" fill="#5c3d2e" />
      <path
        d="M200 40 H250 V110 Q250 150 225 155 Q200 150 200 110 Z"
        fill="#c41e3a"
        stroke="#f4ead8"
        strokeWidth="3"
      />
      <rect x="198" y="36" width="54" height="12" fill="#f7f4ef" />
      <SantaFigure x={120} y={100} scale={0.95} animate={animate} />
      <motion.g
        animate={animate ? { y: [0, 28, 28], opacity: [1, 1, 0] } : {}}
        transition={{ duration: 2.4, repeat: Infinity }}
      >
        <rect x="214" y="70" width="18" height="14" rx="2" fill="#3dba6a" />
        <rect x="220" y="66" width="6" height="18" fill="#e8b84a" />
      </motion.g>
    </>
  )
}

function CookieScene({ animate }: { animate: boolean }) {
  return (
    <>
      <rect x="50" y="145" width="220" height="14" rx="2" fill="#5c3d2e" />
      <ellipse cx="210" cy="142" rx="28" ry="8" fill="#f4ead8" />
      <SantaFigure x={130} y={95} scale={1} animate={animate} />
      <motion.g
        animate={animate ? { rotate: [0, -12, 0], x: [0, -4, 0] } : {}}
        transition={{ duration: 1.4, repeat: Infinity }}
        style={{ transformOrigin: '175px 120px' }}
      >
        <circle cx="175" cy="118" r="12" fill="#c08457" />
        <circle cx="170" cy="114" r="1.5" fill="#5c3d2e" />
        <circle cx="178" cy="120" r="1.5" fill="#5c3d2e" />
        <circle cx="174" cy="122" r="1.2" fill="#5c3d2e" />
      </motion.g>
      {animate && (
        <motion.circle
          cx="188"
          cy="112"
          r="2"
          fill="#c08457"
          animate={{ y: [0, 20], opacity: [1, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
      )}
    </>
  )
}

function MilkScene({ animate }: { animate: boolean }) {
  return (
    <>
      <rect x="50" y="145" width="220" height="14" rx="2" fill="#5c3d2e" />
      <SantaFigure x={125} y={95} scale={1} animate={animate} />
      <motion.g
        animate={animate ? { rotate: [0, -18, 0] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ transformOrigin: '185px 130px' }}
      >
        <path d="M175 110 H200 V145 Q200 152 187 152 Q175 152 175 145 Z" fill="#dbeafe" opacity="0.9" />
        <rect x="175" y="110" width="25" height="8" fill="#f7f4ef" opacity="0.5" />
        <motion.rect
          x="178"
          y="118"
          width="19"
          height="24"
          fill="#f7f4ef"
          animate={animate ? { height: [24, 10, 24], y: [118, 132, 118] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.g>
    </>
  )
}

function WaveScene({ animate }: { animate: boolean }) {
  return (
    <>
      <House x={40} y={110} />
      <House x={210} y={120} />
      <motion.g
        animate={animate ? { x: [0, 10, 0], y: [0, -5, 0] } : {}}
        transition={{ duration: 2.8, repeat: Infinity }}
      >
        <Sleigh x={128} y={88} scale={0.72} />
        <SantaFigure x={150} y={68} scale={0.72} armWave animate={animate} />
        <Reindeer x={188} y={86} scale={0.58} pose="fly" animate={animate} />
        <Reindeer x={222} y={82} scale={0.6} pose="fly" rudolph animate={animate} delay={0.12} />
      </motion.g>
    </>
  )
}