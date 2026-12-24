import { useMemo } from 'react'

type Props = {
  score: number
  compact?: boolean
}

/** Discrete “brick” lights — believable for a jittery 70–95 scan, not a smooth ring. */
function activeBricks(score: number) {
  const clamped = Math.min(95, Math.max(70, score))
  return Math.min(5, Math.max(1, Math.round((clamped - 70) / 5)))
}

function statusLabel(score: number) {
  if (score >= 90) return 'Clear passage'
  if (score >= 82) return 'Mostly open'
  if (score >= 75) return 'Tight fit'
  return 'Watch soot'
}

export function ChimneyReadout({ score, compact = false }: Props) {
  const bricks = useMemo(() => activeBricks(score), [score])
  const status = useMemo(() => statusLabel(score), [score])

  if (compact) {
    return (
      <div className="rounded bg-[#1b3326]/80 p-2">
        <p className="text-[#b5a89a]">Chimney integrity</p>
        <p className="font-mono text-lg text-[#e8b84a]">{score}</p>
        <p className="mt-0.5 text-[9px] text-[#b5a89a]">{status}</p>
      </div>
    )
  }

  return (
    <div className="flex w-[5.5rem] flex-col items-center gap-1">
      <svg width="56" height="64" viewBox="0 0 56 64" aria-hidden className="shrink-0">
        <rect x="14" y="28" width="28" height="34" rx="2" fill="#2a211c" stroke="#3f6b4a" strokeWidth="1" />
        <rect x="18" y="8" width="20" height="12" rx="1" fill="#3d1218" stroke="#c41e3a" strokeWidth="1" />
        <path d="M16 22 Q28 18 40 22" fill="none" stroke="#b5a89a" strokeWidth="2" opacity="0.5" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x="24"
            y={38 + i * 6}
            width="8"
            height="4"
            rx="0.5"
            fill={i < bricks ? '#e8b84a' : '#1b3326'}
            stroke={i < bricks ? '#f3d48a' : '#3f6b4a'}
            strokeWidth="0.5"
          />
        ))}
      </svg>
      <span className="font-mono text-[11px] font-semibold text-[#f4ead8]">{score}</span>
      <span className="text-center text-[8px] uppercase leading-tight tracking-wide text-[#b5a89a]">
        Chimney scan
      </span>
      <span className="text-center text-[8px] leading-tight text-[#3dba6a]">{status}</span>
    </div>
  )
}