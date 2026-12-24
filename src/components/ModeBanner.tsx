import { motion } from 'framer-motion'
import { formatDuration, intervalToDuration } from 'date-fns'
import type { FlightMode } from '../lib/christmasCalendar'
import { msUntilLaunch } from '../lib/christmasCalendar'
import { ChristmasTree } from './ChristmasTree'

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
      className="relative border-b border-[#3f6b4a]/60 bg-[#14261c]/90 px-4 py-3 pt-6 backdrop-blur"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 items-start gap-2 sm:items-center sm:gap-3">
          <ChristmasTree className="hidden shrink-0 sm:block" size={56} />
          <a
            className="wiz-home shrink-0 rounded-md ring-[#e8b84a]/40 hover:ring-2"
            href="https://www.wildideazone.com/"
            title="Wild Idea Zone: more projects"
          >
            <img src="/wild-idea-zone.svg" alt="Wild Idea Zone" width={28} height={28} />
          </a>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-xs tracking-widest text-[#e8b84a]">SANTA COMMAND CENTER</p>
            <h1 className="text-lg font-semibold text-[#f4ead8] sm:text-xl">{title}</h1>
            <p className="text-sm text-[#b5a89a]">{sub}</p>
          </div>
          <ChristmasTree className="hidden shrink-0 sm:ml-2 sm:block" size={56} />
        </div>
        {countdown && (
          <div
            className="mt-2 rounded border border-[#e8b84a]/50 bg-[#1b3326] px-4 py-2 font-mono text-[#f3d48a] sm:mt-0"
            aria-live="polite"
          >
            T− {countdown || '—'}
          </div>
        )}
        {mode === 'LIVE' && (
          <span className="mt-2 inline-flex items-center gap-2 font-mono text-sm text-[#f0435a] sm:mt-0">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#c41e3a]" />
            LIVE
          </span>
        )}
      </div>
    </motion.header>
  )
}