import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

const QUIPS = ['Ho ho!', 'Cookies?', 'Nice list!'] as const

function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, n))
}

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

function getReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function Snowman() {
  const rootRef = useRef<HTMLDivElement>(null)
  const reduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false)
  const targetRef = useRef({ tilt: 0, nod: 0, pupilX: 0, pupilY: 0 })
  const currentRef = useRef({ tilt: 0, nod: 0, pupilX: 0, pupilY: 0 })
  const rafRef = useRef(0)
  const [render, setRender] = useState({ tilt: 0, nod: 0, pupilX: 0, pupilY: 0 })
  const [blinking, setBlinking] = useState(false)
  const [waving, setWaving] = useState(false)
  const [hopping, setHopping] = useState(false)
  const [quip, setQuip] = useState<string | null>(null)

  const reducedRef = useRef(reduced)
  reducedRef.current = reduced

  useEffect(() => {
    let running = true
    const loop = () => {
      if (!running) return
      const c = currentRef.current
      const t = targetRef.current
      const lerp = reducedRef.current ? 1 : 0.12
      c.tilt += (t.tilt - c.tilt) * lerp
      c.nod += (t.nod - c.nod) * lerp
      c.pupilX += (t.pupilX - c.pupilX) * lerp
      c.pupilY += (t.pupilY - c.pupilY) * lerp
      setRender({ ...c })
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => {
      running = false
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = rootRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height * 0.28
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const angle = Math.atan2(dy, dx)
      const dist = Math.min(1, Math.hypot(dx, dy) / 280)
      targetRef.current = {
        tilt: clamp(dx / 18, -18, 18),
        nod: clamp(dy / 22, -10, 12),
        pupilX: Math.cos(angle) * 2.2 * dist,
        pupilY: Math.sin(angle) * 2.2 * dist,
      }
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useEffect(() => {
    if (reduced) return
    let timeout: ReturnType<typeof setTimeout>
    const schedule = () => {
      const delay = 3000 + Math.random() * 2000
      timeout = setTimeout(() => {
        setBlinking(true)
        setTimeout(() => {
          setBlinking(false)
          schedule()
        }, 120)
      }, delay)
    }
    schedule()
    return () => clearTimeout(timeout)
  }, [reduced])

  const onEnter = () => {
    if (reduced) return
    setWaving(true)
    window.setTimeout(() => setWaving(false), 1200)
  }

  const onClick = () => {
    if (!reduced) {
      setHopping(true)
      window.setTimeout(() => setHopping(false), 320)
    }
    setQuip(QUIPS[Math.floor(Math.random() * QUIPS.length)])
    window.setTimeout(() => setQuip(null), 1500)
  }

  const headTransform = `translate(60 58) rotate(${render.tilt}) translate(-60 ${-58 + render.nod * 0.3})`
  const eyeScale = blinking ? 'scaleY(0.1)' : 'scaleY(1)'

  return (
    <div
      ref={rootRef}
      className={`fixed bottom-3 right-3 z-40 w-[88px] sm:bottom-3 sm:right-3 sm:w-[120px] ${
        reduced ? '' : 'animate-snowman-bob'
      } ${hopping ? '-translate-y-2.5 transition-transform duration-200' : ''}`}
      onPointerEnter={onEnter}
      onClick={onClick}
      role="img"
      aria-label="Friendly snowman guide"
    >
      {quip && <SpeechBubble text={quip} />}
      <svg viewBox="0 0 120 160" className="h-auto w-full drop-shadow-lg">
        <ellipse cx="60" cy="152" rx="36" ry="6" fill="rgba(0,0,0,0.35)" />
        <circle cx="60" cy="118" r="32" fill="#f7f4ef" stroke="#e8dfd0" strokeWidth="1" />
        <circle cx="60" cy="78" r="24" fill="#f7f4ef" stroke="#e8dfd0" strokeWidth="1" />
        {/* Scarf sits on the neck, not on the face */}
        <ellipse cx="60" cy="61" rx="21" ry="5.5" fill="#c41e3a" stroke="#a01830" strokeWidth="0.5" />
        <rect x="54" y="58" width="12" height="5" rx="1" fill="#e8b84a" />
        <path d="M 46 63 L 38 76 L 44 78 Z" fill="#c41e3a" />
        <path d="M 74 63 L 82 78 L 76 79 Z" fill="#e8b84a" />
        <circle cx="60" cy="70" r="2" fill="#2a211c" />
        <circle cx="60" cy="78" r="2" fill="#2a211c" />
        <circle cx="60" cy="86" r="2" fill="#2a211c" />
        <line x1="38" y1="82" x2="22" y2="72" stroke="#5c3d2e" strokeWidth="3" strokeLinecap="round" />
        <g
          className={waving ? 'animate-snowman-wave' : undefined}
          style={{ transformOrigin: '82px 82px', transformBox: 'fill-box' }}
        >
          <line x1="82" y1="82" x2="98" y2="68" stroke="#5c3d2e" strokeWidth="3" strokeLinecap="round" />
        </g>
        <g transform={headTransform}>
          <circle cx="60" cy="42" r="20" fill="#f7f4ef" stroke="#e8dfd0" strokeWidth="1" />
          <g style={{ transform: eyeScale, transformOrigin: '52px 38px' }}>
            <circle cx="52" cy="38" r="4" fill="#f7f4ef" stroke="#2a211c" strokeWidth="1" />
            <circle cx={52 + render.pupilX} cy={38 + render.pupilY} r="1.8" fill="#2a211c" />
          </g>
          <g style={{ transform: eyeScale, transformOrigin: '68px 38px' }}>
            <circle cx="68" cy="38" r="4" fill="#f7f4ef" stroke="#2a211c" strokeWidth="1" />
            <circle cx={68 + render.pupilX} cy={38 + render.pupilY} r="1.8" fill="#2a211c" />
          </g>
          <polygon points="60,41 54,49 66,49" fill="#e86a2a" stroke="#c45a1a" strokeWidth="0.5" />
          <path
            d="M 52 51 Q 60 56 68 51"
            fill="none"
            stroke="#2a211c"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect x="42" y="18" width="36" height="5" rx="2" fill="#c41e3a" />
          <rect x="46" y="4" width="28" height="16" rx="2" fill="#c41e3a" />
          <rect x="46" y="12" width="28" height="4" fill="#e8b84a" />
        </g>
      </svg>
    </div>
  )
}

function SpeechBubble({ text }: { text: string }) {
  return (
    <div className="absolute -top-8 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[#e8b84a]/60 bg-[#14261c] px-2 py-1 font-mono text-[10px] text-[#f3d48a] shadow-lg">
      {text}
    </div>
  )
}