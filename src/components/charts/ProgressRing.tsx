import { motion } from 'framer-motion'

type Props = {
  value: number
  max?: number
  label: string
  display: string
  color: string
  size?: number
}

export function ProgressRing({
  value,
  max = 100,
  label,
  display,
  color,
  size = 88,
}: Props) {
  const pct = Math.min(1, Math.max(0, value / max))
  const thickness = 8
  const r = (size - thickness) / 2
  const c = size / 2
  const circumference = 2 * Math.PI * r
  const len = pct * circumference

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={c}
            cy={c}
            r={r}
            fill="none"
            stroke="#2a211c"
            strokeWidth={thickness}
          />
          <motion.circle
            cx={c}
            cy={c}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={thickness}
            strokeLinecap="round"
            initial={{ strokeDasharray: `0 ${circumference}` }}
            animate={{ strokeDasharray: `${len} ${circumference}` }}
            transition={{ duration: 0.5 }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center px-1 text-center">
          <span className="font-mono text-[11px] font-semibold leading-tight text-[#f4ead8] sm:text-xs">
            {display}
          </span>
        </div>
      </div>
      <span className="max-w-[5.5rem] text-center text-[9px] uppercase tracking-wide text-[#b5a89a]">
        {label}
      </span>
    </div>
  )
}