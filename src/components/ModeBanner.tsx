import { motion } from 'framer-motion'
import { formatDuration, intervalToDuration } from 'date-fns'
import type { FlightMode } from '../lib/christmasCalendar'
import { msUntilLaunch } from '../lib/christmasCalendar'

type Props = {
  mode: FlightMode
  now?: Date
}

const labels: Record<FlightMode, { title: string; sub: string }> = {
  LIVE: {
    title: 'LIVE — North Pole Network Operations',
    sub: 'Westbound delivery orbit in progress. All numbers estimated for entertainment.',
  },
  REHEARSAL: {
    title: 'TRAINING FLIGHT — Dec 24 preview',
    sub: '90-second rehearsal loop. LIVE tracking activates Dec 24 00:00 UTC.',
  },
  COUNTDOWN: {
    title: 'STANDBY — Sleigh at North Pole',
    sub: 'Countdown to Christmas Eve launch.',
  },
}

export function ModeBanner({ mode, now = new Date() }: Props) {
  const { title, sub } = labels[mode]
  const ms = mode === 'COUNTDOWN' ? msUntilLaunch(now) : 0
  const dur = intervalToDuration({ start: 0, end: ms })
  const countdown =
    mode === 'COUNTDOWN'
      ? formatDuration(dur, { format: ['days', 'hours', 'minutes', 'seconds'] })
      : null

  return (
    <motion.header
      className="border-b border-cyan-900/50 bg-slate-950/80 px-4 py-3 backdrop-blur"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest text-cyan-400/90">SANTA COMMAND CENTER</p>
          <h1 className="text-lg font-semibold text-white sm:text-xl">{title}</h1>
          <p className="text-sm text-slate-400">{sub}</p>
        </div>
        {countdown && (
          <div
            className="mt-2 rounded border border-amber-500/40 bg-amber-950/30 px-4 py-2 font-mono text-amber-200 sm:mt-0"
            aria-live="polite"
          >
            T− {countdown || '—'}
          </div>
        )}
        {mode === 'LIVE' && (
          <span className="mt-2 inline-flex items-center gap-2 font-mono text-sm text-red-400 sm:mt-0">
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
            LIVE
          </span>
        )}
      </div>
    </motion.header>
  )
}