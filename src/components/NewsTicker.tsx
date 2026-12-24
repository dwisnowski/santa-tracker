const FACTS = [
  'NP NEWS: ISS crew reports glitter contrail over Tasmania.',
  'AURORA INDEX: KP4 — Rudolph calibration nominal.',
  'LOGISTICS: Cookie reserves at 94% — gingerbread futures stable.',
  'MET: Storm cell bypassed over North Atlantic — 12 min saved.',
  'ELF OPS: Wrapping sector 7 cleared QA with zero ribbon tangles.',
]

export function NewsTicker() {
  const segment = FACTS.join('   ◆   ')
  const text = `${segment}   ◆   ${segment}`
  return (
    <div className="overflow-hidden border-y border-[#3f6b4a]/50 bg-[#1b3326]/80 py-1.5">
      <p
        className="whitespace-nowrap font-mono text-xs text-[#f3d48a]/90"
        style={{ animation: 'marquee 45s linear infinite' }}
      >
        {text}
      </p>
    </div>
  )
}