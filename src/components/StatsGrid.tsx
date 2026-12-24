import { motion } from 'framer-motion'
import type { DeliveryStats } from '../lib/statsEngine'
import { DonutChart } from './charts/DonutChart'
import { ProgressRing } from './charts/ProgressRing'
import { StackedBar } from './charts/StackedBar'
import {
  HomesRemainingIcon,
  HomesVisitedIcon,
  RooftopSleigh,
  StatIconTile,
  StockingFill,
  TimezoneWheel,
  TreeGrove,
  WeatherBypass,
  WorldFlags,
} from './charts/statsWidgets'

const GIFT_COLORS: Record<string, string> = {
  Toys: '#c41e3a',
  Books: '#e8b84a',
  Socks: '#3dba6a',
  Tech: '#7eb6ff',
  'Mystery lumps': '#c08457',
}

function fmt(n: number) {
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`
  return n.toLocaleString()
}

type Props = { stats: DeliveryStats; compact?: boolean }

export function StatsGrid({ stats: s, compact = false }: Props) {
  const totalHomes = s.homesVisited + s.homesRemaining
  const visitedShare = totalHomes > 0 ? s.homesVisited / totalHomes : 0
  const treeLit = Math.min(5, Math.max(0, Math.round((s.treesServiced / 900_000_000) * 5)))

  const giftSlices = s.giftsByCategory.map((g) => ({
    label: g.label,
    value: g.pct,
    color: GIFT_COLORS[g.label] ?? '#b5a89a',
  }))

  const donutSize = compact ? 92 : 140
  const ringSize = compact ? 72 : 100

  return (
    <motion.section
      className={`rounded-lg border border-[#3f6b4a] bg-[#14261c]/90 ${compact ? 'p-3' : 'p-4'}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      aria-live="polite"
    >
      <div className={`flex flex-wrap items-end justify-between gap-2 ${compact ? 'mb-2' : 'mb-3'}`}>
        <div>
          <h2 className="font-mono text-xs tracking-wider text-[#e8b84a]">DELIVERY STATISTICS</h2>
          <p className={`text-[#b5a89a] ${compact ? 'text-[10px]' : 'text-xs'}`}>
            Estimated stylized totals — not surveyed data.
          </p>
        </div>
        {compact && (
          <ProgressRing
            label="Homes visited"
            display={fmt(s.homesVisited)}
            value={visitedShare * 100}
            color="#3dba6a"
            size={ringSize}
          />
        )}
      </div>

      {!compact && (
        <div className="mb-6 flex flex-wrap justify-center gap-4">
          <ProgressRing
            label="Homes visited"
            display={fmt(s.homesVisited)}
            value={visitedShare * 100}
            color="#3dba6a"
            size={ringSize}
          />
        </div>
      )}

      <div className={`grid grid-cols-2 gap-2 sm:grid-cols-3 ${compact ? 'mb-3' : 'mb-6 gap-3'}`}>
        <StatIconTile label="Homes visited" value={fmt(s.homesVisited)} compact={compact}>
          <HomesVisitedIcon share={visitedShare} />
        </StatIconTile>
        <StatIconTile label="Homes remaining" value={fmt(s.homesRemaining)} compact={compact}>
          <HomesRemainingIcon />
        </StatIconTile>
        <StatIconTile label="Stockings filled" value={fmt(s.stockingsFilled)} compact={compact}>
          <StockingFill fill={Math.min(1, visitedShare + 0.15)} />
        </StatIconTile>
        <StatIconTile label="Trees serviced" value={fmt(s.treesServiced)} compact={compact}>
          <TreeGrove litCount={treeLit} />
        </StatIconTile>
        <StatIconTile label="Roofs parked on" value={fmt(s.roofsParked)} compact={compact}>
          <RooftopSleigh />
        </StatIconTile>
        <StatIconTile label="Countries crossed" value={String(s.countriesCrossed)} compact={compact}>
          <WorldFlags countries={s.countriesCrossed} />
        </StatIconTile>
        <StatIconTile label="Time zones cleared" value={String(s.timezonesCleared)} compact={compact}>
          <TimezoneWheel cleared={s.timezonesCleared} />
        </StatIconTile>
        <StatIconTile label="Time zones left" value={String(s.timezonesRemaining)} compact={compact}>
          <TimezoneWheel cleared={s.timezonesCleared} />
        </StatIconTile>
        <StatIconTile label="Weather bypasses" value={String(s.weatherDelays)} compact={compact}>
          <WeatherBypass count={s.weatherDelays} />
        </StatIconTile>
      </div>

      <div className={`grid gap-3 ${compact ? 'md:grid-cols-2' : 'gap-6 lg:grid-cols-2'}`}>
        <motion.div layout className="rounded-lg border border-[#3f6b4a]/50 bg-[#1b3326]/50 p-2.5 sm:p-3">
          <p className={`mb-2 font-medium text-[#f4ead8] ${compact ? 'text-[10px]' : 'text-xs'}`}>
            Nice list vs naughty list
          </p>
          <DonutChart
            slices={[
              { label: 'Nice', value: s.nicePct, color: '#3dba6a' },
              { label: 'Naughty', value: 100 - s.nicePct, color: '#c41e3a' },
            ]}
            size={donutSize}
            thickness={compact ? 14 : 18}
            centerLabel="Nice list"
            centerValue={`${s.nicePct.toFixed(1)}%`}
            compact={compact}
          />
          <p
            className={`mt-2 rounded border border-[#3f6b4a]/40 bg-[#14261c]/60 px-2 py-1.5 text-center font-mono text-[#3dba6a] ${
              compact ? 'text-[10px]' : 'text-xs'
            }`}
          >
            Nice list: {s.nicePct.toFixed(1)}% · Naughty: {(100 - s.nicePct).toFixed(1)}%
          </p>
        </motion.div>

        <motion.div layout className="rounded-lg border border-[#3f6b4a]/50 bg-[#1b3326]/50 p-2.5 sm:p-3">
          <p className={`mb-2 font-medium text-[#f4ead8] ${compact ? 'text-[10px]' : 'text-xs'}`}>
            Gifts by category
          </p>
          <DonutChart
            slices={giftSlices}
            size={donutSize}
            thickness={compact ? 14 : 18}
            centerLabel="Gifts"
            centerValue="100%"
            compact={compact}
          />
        </motion.div>

        <motion.div
          className={`rounded-lg border border-[#3f6b4a]/50 bg-[#1b3326]/50 p-2.5 sm:p-3 ${compact ? 'md:col-span-2' : 'lg:col-span-2'}`}
          layout
        >
          <p className={`mb-1.5 text-[#b5a89a] ${compact ? 'text-[10px]' : 'text-xs'}`}>
            Entry method (tonight)
          </p>
          <StackedBar
            segments={[
              { label: 'Chimney', pct: s.chimneyPct, color: '#c41e3a' },
              { label: 'Door/garage', pct: s.doorPct, color: '#e8b84a' },
              { label: 'Window', pct: s.windowPct, color: '#3dba6a' },
            ]}
          />
          <p className={`mt-1.5 font-mono text-[#b5a89a] ${compact ? 'text-[10px]' : 'text-xs'}`}>
            Chimney {s.chimneyPct}% · Door/garage {s.doorPct}% · Window {s.windowPct}%
          </p>
        </motion.div>
      </div>
    </motion.section>
  )
}