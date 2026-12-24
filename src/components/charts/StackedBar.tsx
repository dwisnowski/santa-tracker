import { motion } from 'framer-motion'

type Segment = { label: string; pct: number; color: string }

type Props = { segments: Segment[] }

export function StackedBar({ segments }: Props) {
  return (
    <div>
      <div className="flex h-4 overflow-hidden rounded-full border border-[#3f6b4a]/40">
        {segments.map((s) => (
          <motion.div
            key={s.label}
            className="h-full"
            style={{ backgroundColor: s.color, width: `${s.pct}%` }}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
            title={s.label}
          />
        ))}
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
            <span className="text-[#b5a89a]">{s.label}</span>
            <span className="font-mono text-[#f3d48a]">{s.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}