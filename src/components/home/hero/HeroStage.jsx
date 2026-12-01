import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { createGame } from './game/createGame'
import HeroTitle from './HeroTitle'
import { HERO_BUCKETS, HERO_SAFE, HERO_THREATS, MODELS } from '../../../data/home'
import { useInView } from '../../../hooks/useInView'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

const pad = (n) => String(n).padStart(3, '0')
const BG = 'radial-gradient(ellipse at 50% 28%, #12235a 0%, #0a1335 52%, #060b1e 100%)'

// tiny WebAudio blips: [start frequency Hz, wave, seconds, optional end frequency (sweep)]
const SOUNDS = { ok: [560, 'sine', 0.12], lock: [1600, 'sawtooth', 0.22, 260], block: [220, 'sawtooth', 0.16], breach: [90, 'sawtooth', 0.35] }

/**
 * React side of the hero. It does NOT animate anything itself:
 *   - mounts the <canvas> and hands it to the game (createGame)
 *   - forwards mouse/touch to the game
 *   - shows the three counters (the game reports them through onStats)
 *   - starts/stops the game when the hero is on/off screen
 */
export default function HeroStage() {
  const wrap = useRef(null)
  const canvasRef = useRef(null)
  const titleRef = useRef(null)
  const gameRef = useRef(null)
  const audioRef = useRef(null)
  const mutedRef = useRef(true)
  const [muted, setMuted] = useState(true)
  const [stats, setStats] = useState({ governed: 0, blocked: 0, shield: 100 })
  const inView = useInView(wrap)
  const reduced = usePrefersReducedMotion()

  const beep = (kind) => {
    const ac = audioRef.current
    if (mutedRef.current || !ac) return
    const [freq, type, len, to] = SOUNDS[kind]
    const o = ac.createOscillator()
    const g = ac.createGain()
    o.type = type
    o.frequency.setValueAtTime(freq, ac.currentTime)
    if (to) o.frequency.exponentialRampToValueAtTime(to, ac.currentTime + len)
    g.gain.setValueAtTime(0.025, ac.currentTime)
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + len)
    o.connect(g).connect(ac.destination)
    o.start()
    o.stop(ac.currentTime + len + 0.01)
  }

  // create the game once (and again only if reduced-motion changes)
  useEffect(() => {
    const canvas = canvasRef.current
    // letters glow red for a moment each time a laser leaves them
    let flashT = 0
    const flashTitle = () => {
      const h = titleRef.current?.querySelector('h1')
      if (!h) return
      h.classList.add('is-firing'); clearTimeout(flashT)
      flashT = setTimeout(() => h.classList.remove('is-firing'), 260)
    }
    const game = createGame(canvas, { buckets: HERO_BUCKETS, safeLabels: HERO_SAFE, threatLabels: HERO_THREATS, onStats: setStats, onSound: beep, onLaser: flashTitle })
    gameRef.current = game
    // the laser is fired FROM the title letters: tell the game the bottom edge of the last line of letters and the words' left/right edges
    const syncEmitter = () => {
      const h = titleRef.current?.querySelector('h1')
      if (!h) return
      const c = canvas.getBoundingClientRect()
      const r = h.getBoundingClientRect()
      const cs = getComputedStyle(h)
      const lh = parseFloat(cs.fontSize) * 0.92 // matches line-height in .hero-wordmark
      const rg = document.createRange(); rg.selectNodeContents(h)
      const words = rg.getBoundingClientRect() // tight box around the actual letters
      const x0 = words.left, x1 = words.right
      game.setEmitter({ y: r.bottom - c.top - lh * 0.14, x0: x0 - c.left, x1: x1 - c.left })
    }
    game.resize()
    syncEmitter()
    document.fonts?.ready.then(syncEmitter)
    const ro = new ResizeObserver(() => { game.resize(); syncEmitter(); if (reduced) game.renderStatic() })
    ro.observe(canvas)
    if (titleRef.current) ro.observe(titleRef.current)
    return () => { ro.disconnect(); game.destroy() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  // run only while visible and the tab is active
  useEffect(() => {
    const g = gameRef.current
    if (!g) return
    if (reduced) { g.renderStatic(); return }
    const sync = () => (inView && !document.hidden ? g.start() : g.stop())
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [inView, reduced])

  const local = (ev) => {
    const r = canvasRef.current.getBoundingClientRect()
    return [ev.clientX - r.left, ev.clientY - r.top]
  }

  const toggleSound = () => {
    const next = !muted
    if (!next && !audioRef.current) {
      const AC = window.AudioContext || window.webkitAudioContext
      if (AC) audioRef.current = new AC()
    }
    mutedRef.current = next
    setMuted(next)
  }

  const shieldColor = stats.shield > 60 ? 'text-emerald-400' : stats.shield > 30 ? 'text-amber-300' : 'text-red-400'

  return (
    <section ref={wrap} aria-label="SourceControl governance demo" className="relative overflow-hidden text-white" style={{ background: BG }}>
      <div className="relative h-[min(74svh,700px)] min-h-[460px] w-full sm:min-h-[520px]">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full cursor-crosshair touch-pan-y"
          onPointerMove={(e) => gameRef.current?.pointerMove(...local(e), e.pointerType)}
          onPointerDown={(e) => gameRef.current?.pointerDown(...local(e), e.pointerType)}
          onPointerLeave={() => gameRef.current?.pointerLeave()}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(2,5,16,.6)_100%)]" aria-hidden="true" />

        <div ref={titleRef} className="pointer-events-none absolute inset-x-0 top-[6%] px-4 text-center">
          <HeroTitle paused={!inView} />
        </div>
        <p className="sr-only">Interactive demo. Red threats fall from the top: click or tap one to destroy it before it crosses the breach line. Gold verified results fall into the governance buckets.</p>

        <button
          type="button" onClick={toggleSound}
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'} aria-pressed={!muted}
          className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 backdrop-blur transition hover:border-goldsoft hover:text-white"
        >
          {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
      </div>

      <div className="relative flex items-center justify-center gap-2 pb-3 pt-1 text-[10px] font-bold uppercase tracking-[0.14em] sm:gap-3">
        <Pill>Governed <b className="ml-1 text-goldsoft">{pad(stats.governed)}</b></Pill>
        <Pill>Blocked <b className="ml-1 text-red-400">{pad(stats.blocked)}</b></Pill>
        <Pill><span className={`mr-1 ${shieldColor}`}>⛨</span>Shield <b className={`ml-1 ${shieldColor}`}>{stats.shield}%</b></Pill>
      </div>

      <ModelMarquee />
    </section>
  )
}

const Pill = ({ children }) => (
  <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1 text-white/70 backdrop-blur">{children}</span>
)

function ModelMarquee() {
  return (
    <div className="relative overflow-hidden border-t border-white/10 bg-black/30 py-2.5 text-[10px] text-white/45" aria-hidden="true">
      <div className="flex w-max animate-marquee whitespace-nowrap [animation-duration:60s]">
        {[0, 1].map((k) => (
          <div key={k} className="flex">
            {MODELS.map(([vendor, name]) => (
              <span key={k + name} className="mx-5 inline-flex items-center gap-2">
                <i className="h-1 w-1 rounded-full bg-goldsoft/80" />
                <span className="uppercase tracking-wider text-white/30">{vendor}</span>
                <span className="font-semibold text-white/65">{name}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
