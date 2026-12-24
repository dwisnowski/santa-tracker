import { motion, AnimatePresence } from 'framer-motion'
import type { Telemetry } from '../lib/statsEngine'

type Props = {
  active: boolean
  city: string
  heading: number
  telemetry: Telemetry
}

export function SantaCamOverlay({ active, city, heading, telemetry: t }: Props) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          aria-hidden={!active}
        >
          {/* Vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 72% 68% at 50% 48%, transparent 35%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.92) 100%)',
            }}
          />
          {/* Scanlines */}
          <div className="scanlines absolute inset-0 opacity-50" />
          {/* Film grain / noise */}
          <div
            className="absolute inset-0 opacity-[0.18]"
            aria-hidden
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
              animation: 'grain 0.35s steps(2) infinite',
            }}
          />

          <div className="absolute left-3 top-3 flex items-center gap-2 font-mono text-xs text-red-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
            REC
          </div>
          <div className="absolute right-3 top-3 font-mono text-[10px] text-red-300/80">SANTA CAM · COCKPIT-1</div>

          <div className="absolute bottom-6 left-0 right-0 px-6">
            <div className="rounded border border-red-500/40 bg-black/65 px-4 py-3 backdrop-blur-sm">
              <p className="font-mono text-[10px] uppercase tracking-widest text-red-300/90">Forward view</p>
              <p className="mt-1 text-lg font-semibold text-white">Routing → {city}</p>
              <motion.div
                className="mt-2 grid grid-cols-3 gap-2 font-mono text-[10px] text-[#f3d48a] sm:text-xs"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <span>HDG {heading}°</span>
                <span>ALT {t.altitudeFt.toLocaleString()} ft</span>
                <span>{t.groundSpeedMph.toLocaleString()} mph</span>
                <span>ETA {t.etaNextCityMin}m</span>
                <span>{t.presentsPerSec.toLocaleString()}/s</span>
                <span>RNG {t.reindeerStamina}%</span>
              </motion.div>
            </div>
          </div>

          {/* HUD crosshair */}
          <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20" />
          <div className="absolute left-1/2 top-1/2 h-1 w-8 -translate-x-1/2 -translate-y-1/2 bg-white/25" />
          <div className="absolute left-1/2 top-1/2 h-8 w-1 -translate-x-1/2 -translate-y-1/2 bg-white/25" />

          <style>{`
            @keyframes grain {
              0%, 100% { transform: translate(0, 0); }
              50% { transform: translate(-1%, 1%); }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  )
}