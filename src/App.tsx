import { useCallback, useEffect, useState } from 'react'
import { GlobeMap } from './components/GlobeMap'
import { Hud } from './components/Hud'
import { Manifest } from './components/Manifest'
import { ModeBanner } from './components/ModeBanner'
import { NewsTicker } from './components/NewsTicker'
import { Snowfall } from './components/Snowfall'
import { StatsGrid } from './components/StatsGrid'
import { ArrivalCard } from './components/ArrivalCard'
import { ChristmasLights } from './components/ChristmasLights'
import { Snowman } from './components/Snowman'
import { SantaWindow } from './components/SantaWindow'
import { RouteAgenda } from './components/RouteAgenda'
import { useLocalArrival } from './hooks/useLocalArrival'
import { useSantaTelemetry } from './hooks/useSantaTelemetry'

export default function App() {
  const [paused, setPaused] = useState(false)
  const [metric, setMetric] = useState(false)
  const [santaCam, setSantaCam] = useState(false)
  const [santaWindowOpen, setSantaWindowOpen] = useState(() => {
    try {
      return localStorage.getItem('santa-window-open') !== 'false'
    } catch {
      return true
    }
  })
  const [muted, setMuted] = useState(true)
  const state = useSantaTelemetry(paused)
  const arrivalState = useLocalArrival()

  const togglePause = useCallback(() => setPaused((p) => !p), [])
  const toggleMute = useCallback(() => setMuted((m) => !m), [])
  const toggleSantaCam = useCallback(() => setSantaCam((c) => !c), [])
  const toggleSantaWindow = useCallback(() => {
    setSantaWindowOpen((open) => {
      const next = !open
      try {
        localStorage.setItem('santa-window-open', String(next))
      } catch {
        /* private mode */
      }
      return next
    })
  }, [])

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

  return (
    <div className="aurora-bg relative flex min-h-full flex-col pb-24">
      <Snowfall />
      <div className="relative">
        <ChristmasLights />
        <ModeBanner mode={state.mode} />
      </div>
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
          {santaWindowOpen && (
            <SantaWindow
              mode={state.mode}
              paused={paused}
              nextCityName={state.nextCity.name}
              cookiesConsumed={state.telemetry.cookiesConsumed}
              milkLiters={state.telemetry.milkLiters}
            />
          )}
          <div className="flex flex-wrap gap-2">
            <ToolbarButton onClick={togglePause}>{paused ? 'Resume (Space)' : 'Pause (Space)'}</ToolbarButton>
            <ToolbarButton onClick={() => setMetric((m) => !m)}>
              {metric ? 'km/h / m' : 'mph / ft'}
            </ToolbarButton>
            <ToolbarButton onClick={toggleSantaWindow} active={santaWindowOpen}>
              {santaWindowOpen ? 'Santa Window ON' : 'Santa Window'}
            </ToolbarButton>
            <ToolbarButton onClick={toggleSantaCam} active={santaCam}>
              {santaCam ? 'Santa Cam ON' : 'Santa Cam'}
            </ToolbarButton>
            <ToolbarButton onClick={toggleMute}>{muted ? 'Jingle off (M)' : 'Jingle on (M)'}</ToolbarButton>
          </div>
          <Manifest progress={state.progress} rudolphBeacon={state.telemetry.rudolphBeacon} />
          <StatsGrid stats={state.stats} compact />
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
          <RouteAgenda
            progress={state.progress}
            mode={state.mode}
            geo={arrivalState.geo}
            timeZone={arrivalState.timeZone}
          />
          <Hud telemetry={state.telemetry} metricUnits={metric} nextCity={state.nextCity.name} />
        </div>
      </main>

      <footer className="border-t border-[#3f6b4a]/50 px-4 py-4 text-center text-xs text-[#b5a89a]">
        <p>
          North Pole Network Operations · Humorous estimated figures only · Not affiliated with NORAD ·{' '}
          <span className="text-[#8a7d70]">SPACE pause · M mute</span>
        </p>
        <p className="mt-2 text-[#8a7d70]">
          A{' '}
          <a className="text-[#e8b84a] hover:underline" href="https://www.wildideazone.com/">
            Wild Idea Zone
          </a>{' '}
          project ·{' '}
          <a
            className="text-[#e8b84a] hover:underline"
            href="https://www.wildideazone.com/projects/santa-tracker"
          >
            About this build
          </a>{' '}
          ·{' '}
          <a className="text-[#e8b84a] hover:underline" href="https://www.wildideazone.com/projects">
            More projects
          </a>
        </p>
      </footer>
      <Snowman />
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
          ? 'border-[#c41e3a] bg-[#3d1218]/90 text-[#f3d48a] shadow shadow-[#c41e3a]/30'
          : 'border-[#3f6b4a] bg-[#14261c] text-[#f3d48a] hover:border-[#e8b84a] hover:bg-[#1b3326]'
      }`}
    >
      {children}
    </button>
  )
}