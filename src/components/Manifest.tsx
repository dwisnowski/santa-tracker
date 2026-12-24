import { WAYPOINTS } from '../lib/flightPath'
import { GiftBoxIcon, ReindeerFaces } from './charts/festiveWidgets'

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

type Props = { progress: number; rudolphBeacon: boolean }

export function Manifest({ progress, rudolphBeacon }: Props) {
  const idx = Math.floor(progress * (WAYPOINTS.length - 2))
  const recent = WAYPOINTS.slice(Math.max(0, idx - 4), idx + 1).reverse()

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-lg border border-[#3f6b4a] bg-[#14261c]/85 p-3">
        <h3 className="mb-2 font-mono text-xs text-[#e8b84a]">SLEIGH MANIFEST</h3>
        <ul className="space-y-1 text-sm">
          {recent.map((w) => (
            <li key={w.name} className="flex justify-between gap-2 font-mono text-[#f4ead8]">
              <span className="flex items-center gap-1.5 min-w-0">
                <GiftBoxIcon size={14} />
                <span className="truncate">{w.name}</span>
              </span>
              <span className="shrink-0 text-[#3dba6a]">DELIVERED</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg border border-[#3f6b4a] bg-[#14261c]/85 p-3">
        <h3 className="mb-2 font-mono text-xs text-[#e8b84a]">REINDEER ROSTER</h3>
        <ReindeerFaces rudolphBeacon={rudolphBeacon} />
        <ul className="space-y-0.5 text-xs font-mono text-[#b5a89a]">
          {REINDEER.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}