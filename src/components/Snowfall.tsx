import { useMemo } from 'react'

export function Snowfall() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 55 }, (_, i) => ({
        id: i,
        left: `${(i * 17) % 100}%`,
        delay: `${(i % 10) * 0.7}s`,
        duration: `${6 + (i % 5)}s`,
        size: 2 + (i % 3),
      })),
    [],
  )

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      {flakes.map((f) => (
        <span
          key={f.id}
          className="absolute rounded-full bg-[#f7f4ef]/50 animate-[fall_linear_infinite]"
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            animationDuration: f.duration,
            animationDelay: f.delay,
            top: '-10px',
          }}
        />
      ))}
      <style>{`
        @keyframes fall {
          to { transform: translateY(100vh); opacity: 0.2; }
        }
      `}</style>
    </div>
  )
}