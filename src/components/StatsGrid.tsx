import { motion } from 'framer-motion'
import type { DeliveryStats } from '../lib/statsEngine'

function fmt(n: number) {
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`
  return n.toLocaleString()
}

type Props = { stats: DeliveryStats }

export function StatsGrid({ stats: s }: Props) {
  return (
    <motion.section
      className="rounded-lg border border-violet-900/30 bg-slate-950/85 p-4"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      aria-live="polite"
    >
      <h2 className="mb-3 font-mono text-xs tracking-wider text-violet-300">DELIVERY STATISTICS</h2>
      <p className="mb-3 text-xs text-slate-500">Estimated stylized totals — not surveyed data.</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Stat label="Homes visited" value={fmt(s.homesVisited)} />
        <Stat label="Homes remaining" value={fmt(s.homesRemaining)} />
        <Stat label="Stockings filled" value={fmt(s.stockingsFilled)} />
        <Stat label="Trees serviced" value={fmt(s.treesServiced)} />
        <Stat label="Roofs parked on" value={fmt(s.roofsParked)} />
        <Stat label="Countries crossed" value={String(s.countriesCrossed)} />
        <Stat label="Time zones cleared" value={String(s.timezonesCleared)} />
        <Stat label="Time zones left" value={String(s.timezonesRemaining)} />
        <Stat label="Weather bypasses" value={String(s.weatherDelays)} />
      </div>
      <motion.p
        className="mt-4 rounded border border-emerald-900/40 bg-emerald-950/20 px-3 py-2 text-center font-mono text-emerald-200"
        layout
      >
        Nice list: {s.nicePct.toFixed(1)}% · Naughty: {(100 - s.nicePct).toFixed(1)}%
      </motion.p>
      <motion.div
        className="mt-4 rounded bg-slate-900/60 p-3"
        initial={{ scale: 0.98 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <p className="mb-2 text-xs text-slate-500">Entry method (tonight)</p>
        <div className="flex h-3 overflow-hidden rounded-full text-[10px] font-mono">
          <div className="bg-cyan-600" style={{ width: `${s.chimneyPct}%` }} title="Chimney" />
          <div className="bg-amber-600" style={{ width: `${s.doorPct}%` }} title="Door/garage" />
          <div className="bg-violet-600 flex-1" title="Window" />
        </div>
        <p className="mt-1 font-mono text-xs text-slate-400">
          Chimney {s.chimneyPct}% · Door/garage {s.doorPct}% · Window {s.windowPct}%
        </p>
      </motion.div>
      <div className="mt-4">
        <p className="mb-2 text-xs text-slate-500">Gifts by category</p>
        <ul className="space-y-1">
          {s.giftsByCategory.map((g) => (
            <li key={g.label} className="flex items-center gap-2 text-xs">
              <span className="w-24 text-slate-400">{g.label}</span>
              <motion.div
                className="h-2 flex-1 rounded bg-violet-900/50"
                layout
              >
                <motion.div
                  className="h-full rounded bg-violet-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${g.pct}%` }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
              <span className="w-8 font-mono text-slate-300">{g.pct}%</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded border border-slate-800/80 bg-slate-900/50 px-2 py-2">
      <p className="text-[10px] uppercase tracking-wide text-slate-500">{label}</p>
      <p className="font-mono text-sm text-white sm:text-base">{value}</p>
    </div>
  )
}