import { useCallback, useEffect, useState } from 'react'
import { GlobeMap } from './components/GlobeMap'
import { Hud } from './components/Hud'
import { Manifest } from './components/Manifest'
import { ModeBanner } from './components/ModeBanner'
import { NewsTicker } from './components/NewsTicker'
import { Snowfall } from './components/Snowfall'
import { StatsGrid } from './components/StatsGrid'
import { ArrivalCard } from './components/ArrivalCard'
import { useLocalArrival } from './hooks/useLocalArrival'
import { useSantaTelemetry } from './hooks/useSantaTelemetry'

export default function App() {
  const [paused, setPaused] = useState(false)
  const [metric, setMetric] = useState(false)
  const [santaCam, setSantaCam] = useState(false)
  const [muted, setMuted] = useState(true)
  const state = useSantaTelemetry(paused)
  const arrivalState = useLocalArrival()

  const togglePause = useCallback(() => setPaused((p) => !p), [])
  const toggleMute = useCallback(() => setMuted((m) => !m), [])
  const toggleSantaCam = useCallback(() => setSantaCam((c) => !c), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault()
        togglePause()
      }
      if (e.key === 'm' || e.key === 'M') toggleMute()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [togglePause, toggleMute])

  const share = async () => {
    const city = state.nextCity.name
    const text = `Santa Command Center — currently routing toward ${city}. Track the mission live.`
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Santa Command Center', text, url: window.location.href })
      } catch {
        /* dismissed */
      }
    }
  }

  return (
    <div className="aurora-bg relative flex min-h-full flex-col">
      <Snowfall />
      <ModeBanner mode={state.mode} />
      <NewsTicker />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 p-4 lg:flex-row">
        <div className="flex flex-1 flex-col gap-4">
          <GlobeMap
            position={state.position}
            heading={state.heading}
            trail={state.trail}
            nextCity={state.nextCity}
            nextCityName={state.nextCity.name}
            mode={state.mode}
            paused={paused}
            santaCam={santaCam}
            telemetry={state.telemetry}
          />
          <div className="flex flex-wrap gap-2">
            <ToolbarButton onClick={togglePause}>{paused ? 'Resume (Space)' : 'Pause (Space)'}</ToolbarButton>
            <ToolbarButton onClick={() => setMetric((m) => !m)}>{metric ? 'mph / ft' : 'km/h / m'}</ToolbarButton>
            <ToolbarButton onClick={toggleSantaCam} active={santaCam}>
              {santaCam ? 'Santa Cam ON' : 'Santa Cam'}
            </ToolbarButton>
            <ToolbarButton onClick={toggleMute}>{muted ? 'Jingle off (M)' : 'Jingle on (M)'}</ToolbarButton>
            <ToolbarButton onClick={share}>Share</ToolbarButton>
          </div>
          <Manifest progress={state.progress} />
        </div>
        <div className="flex w-full flex-col gap-4 lg:w-80 lg:shrink-0">
          <ArrivalCard
            arrival={arrivalState.arrival}
            timeZone={arrivalState.timeZone}
            setTimeZone={arrivalState.setTimeZone}
            manualTz={arrivalState.manualTz}
            geo={arrivalState.geo}
            onRequestGeo={arrivalState.requestGeo}
          />
          <Hud telemetry={state.telemetry} metricUnits={metric} nextCity={state.nextCity.name} />
        </div>
      </main>

      <div className="mx-auto w-full max-w-7xl px-4 pb-6">
        <StatsGrid stats={state.stats} />
      </div>

      <footer className="border-t border-slate-800 px-4 py-3 text-center text-xs text-slate-500">
        North Pole Network Operations · Humorous estimated figures only · Not affiliated with NORAD ·{' '}
        <span className="text-slate-600">SPACE pause · M mute</span>
      </footer>
    </div>
  )
}

function ToolbarButton({
  children,
  onClick,
  active = false,
}: {
  children: React.ReactNode
  onClick: () => void
  active?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded border px-3 py-1.5 font-mono text-xs transition ${
        active
          ? 'border-red-500 bg-red-950/80 text-red-200 shadow shadow-red-900/40'
          : 'border-slate-700 bg-slate-900/80 text-cyan-200 hover:border-cyan-600 hover:bg-slate-800'
      }`}
    >
      {children}
    </button>
  )
}