import { useSyncExternalStore } from 'react'

type Props = { className?: string; size?: number }

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

function getReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function ChristmasTree({ className = '', size = 72 }: Props) {
  const reduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 88"
      className={`${reduced ? '' : 'animate-tree-sway'} shrink-0 ${className}`}
      aria-hidden
    >
      <rect x="30" y="68" width="12" height="14" rx="2" fill="#5c3d2e" />
      <polygon points="36,8 8,52 64,52" fill="#1f7a45" />
      <polygon points="36,22 14,58 58,58" fill="#165c33" />
      <polygon points="36,36 20,68 52,68" fill="#0f4525" />
      <circle cx="22" cy="48" r="3" fill="#c41e3a" />
      <circle cx="48" cy="44" r="3" fill="#e8b84a" />
      <circle cx="36" cy="54" r="3" fill="#f4ead8" />
      <circle cx="28" cy="62" r="2.5" fill="#e8b84a" />
      <circle cx="44" cy="60" r="2.5" fill="#f0435a" />
      <polygon points="36,2 33,10 39,10" fill="#e8b84a" />
    </svg>
  )
}