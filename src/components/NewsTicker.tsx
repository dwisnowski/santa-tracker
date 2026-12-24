const FACTS = [
  'NP NEWS: ISS crew reports glitter contrail over Tasmania.',
  'AURORA INDEX: KP4 — Rudolph calibration nominal.',
  'LOGISTICS: Cookie reserves at 94% — gingerbread futures stable.',
  'MET: Storm cell bypassed over North Atlantic — 12 min saved.',
  'ELF OPS: Wrapping sector 7 cleared QA with zero ribbon tangles.',
]

export function NewsTicker() {
  const text = FACTS.join('   ◆   ')
  return (
    <div className="overflow-hidden border-y border-slate-800 bg-slate-900/60 py-1.5">
      <p
        className="animate-[marquee_40s_linear_infinite] whitespace-nowrap font-mono text-xs text-cyan-300/80"
        style={{
          animation: 'marquee 45s linear infinite',
        }}
      >
        {text}
      </p>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}