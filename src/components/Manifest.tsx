import { WAYPOINTS } from '../lib/flightPath'

const REINDEER = [
  'Dasher — velocity nominal',
  'Dancer — choreography synced',
  'Prancer — lift optimal',
  'Vixen — nav backup online',
  'Comet — thermal stable',
  'Cupid — morale +12%',
  'Donner — thunder cleared',
  'Blitzen — static discharge OK',
  'Rudolph — beacon armed',
]

type Props = { progress: number }

export function Manifest({ progress }: Props) {
  const idx = Math.floor(progress * (WAYPOINTS.length - 2))
  const recent = WAYPOINTS.slice(Math.max(0, idx - 4), idx + 1).reverse()

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
        <h3 className="mb-2 font-mono text-xs text-cyan-400">SLEIGH MANIFEST</h3>
        <ul className="space-y-1 text-sm">
          {recent.map((w) => (
            <li key={w.name} className="flex justify-between font-mono text-slate-300">
              <span>{w.name}</span>
              <span className="text-emerald-500/80">DELIVERED</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
        <h3 className="mb-2 font-mono text-xs text-cyan-400">REINDEER ROSTER</h3>
        <ul className="space-y-0.5 text-xs font-mono text-slate-400">
          {REINDEER.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}