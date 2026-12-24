import { motion } from 'framer-motion'

type Props = {
  label: string
  valueLabel: string
  fill: number
}

export function FillMeter({ label, valueLabel, fill }: Props) {
  const pct = Math.min(1, Math.max(0, fill)) * 100
  return (
    <div className="rounded-lg border border-[#3f6b4a]/50 bg-[#1b3326]/60 p-2">
      <div className="mb-1 flex justify-between gap-2 text-[10px]">
        <span className="text-[#b5a89a]">{label}</span>
        <span className="font-mono text-[#f3d48a]">{valueLabel}</span>
      </div>
      <div className="relative h-10 overflow-hidden rounded-md border border-[#3f6b4a]/40 bg-[#2a211c]">
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#c41e3a]/90 to-[#e8b84a]/70"
          initial={{ height: '0%' }}
          animate={{ height: `${pct}%` }}
          transition={{ duration: 0.5 }}
        />
        <div className="pointer-events-none absolute inset-x-2 top-1 h-1 rounded-full bg-white/20" />
      </div>
    </div>
  )
}