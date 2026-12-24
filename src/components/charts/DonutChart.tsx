import { motion } from 'framer-motion'
import { useMemo } from 'react'

export type DonutSlice = { label: string; value: number; color: string }

type Props = {
  slices: DonutSlice[]
  size?: number
  thickness?: number
  centerLabel?: string
  centerValue?: string
  compact?: boolean
}

export function DonutChart({
  slices,
  size = 140,
  thickness = 18,
  centerLabel,
  centerValue,
  compact = false,
}: Props) {
  const total = slices.reduce((a, s) => a + s.value, 0) || 1
  const r = (size - thickness) / 2
  const c = size / 2
  const circumference = 2 * Math.PI * r
  const arcs = useMemo(() => {
    let offset = 0
    return slices.map((slice) => {
      const len = (slice.value / total) * circumference
      const entry = { slice, len, dashOffset: -offset }
      offset += len
      return entry
    })
  }, [slices, total, circumference])

  return (
    <div
      className={`flex items-start gap-2 ${compact ? 'flex-row' : 'flex-col gap-3 sm:flex-row'}`}
    >
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={c}
            cy={c}
            r={r}
            fill="none"
            stroke="#2a211c"
            strokeWidth={thickness}
          />
          {arcs.map(({ slice, len, dashOffset }) => {
            const dash = `${len} ${circumference}`
            return (
              <motion.circle
                key={slice.label}
                cx={c}
                cy={c}
                r={r}
                fill="none"
                stroke={slice.color}
                strokeWidth={thickness}
                strokeLinecap="butt"
                initial={{ strokeDasharray: `0 ${circumference}` }}
                animate={{ strokeDasharray: dash, strokeDashoffset: dashOffset }}
                transition={{ duration: 0.6 }}
              />
            )
          })}
        </svg>
        {(centerLabel || centerValue) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            {centerValue && (
              <span
                className={`font-mono font-semibold text-[#f4ead8] ${compact ? 'text-xs' : 'text-sm'}`}
              >
                {centerValue}
              </span>
            )}
            {centerLabel && (
              <span className="max-w-[70%] text-[9px] uppercase tracking-wide text-[#b5a89a]">
                {centerLabel}
              </span>
            )}
          </div>
        )}
      </div>
      <ul className={`min-w-0 flex-1 space-y-0.5 ${compact ? 'text-[10px]' : 'text-xs'}`}>
        {slices.map((s) => (
          <li key={s.label} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: s.color }} />
            <span className="text-[#b5a89a]">{s.label}</span>
            <span className="ml-auto font-mono text-[#f3d48a]">
              {((s.value / total) * 100).toFixed(1)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}