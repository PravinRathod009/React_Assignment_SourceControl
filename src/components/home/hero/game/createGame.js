import { Backdrop } from './Backdrop'
import { Bucket } from './Bucket'
import { Chip } from './Chip'
import { Laser } from './Laser'
import { Reticle } from './Reticle'
import { fracture } from './Shard'
import { BlockedTag, Dust, Popup, Ring, Shockwave, Spark } from './effects'
import { COLORS, chipFont, clamp, pick, rand } from './utils'

const MAX_CHIPS = 16
const MAX_FX = 240

/**
 * The game "scene". Mental model (same as three.js):
 *
 *   Scene      -> this function: owns every object + the numbers they share (size, breach line)
 *   Objects    -> Backdrop, Bucket, Chip, Shard, effects, Reticle (each has update(dt) and draw(ctx))
 *   Clock/loop -> requestAnimationFrame: update() every object, then render() every object
 *   Raycaster  -> pickThreat(): "which chip is under the pointer?"
 *
 * RULES
 *   every chip comes out of the BOTTOM of the "SourceControl" title and is SCANNED on the way down
 *   gold "verified" chip -> scan passes -> flies into a bucket      => GOVERNED +1
 *   red "threat" chip    -> scan -> LASER from the title (automatic; a tap only makes it sooner)
 *                           -> glitch -> fracture                   => BLOCKED +1
 *   (the old breach line is gone; `breach()` only remains as a safety net)
 */
export function createGame(canvas, { buckets: bucketDefs, safeLabels, threatLabels, onStats, onSound, onLaser }) {
  const ctx = canvas.getContext('2d')

  // numbers every object can read (they receive `scene` in update())
  const scene = { W: 0, H: 0, dpr: 1, scale: 1, lineY: 0, scanY: 0, scanSpan: 0, emitter: null, catchSafe, breach, destroyThreat, autoBlock, verified }

  const backdrop = new Backdrop()
  const buckets = bucketDefs.map((d) => new Bucket(d))
  const reticle = new Reticle()
  const chips = []
  const lasers = [] // drawn under the chips so the beam seems to hit them
  const fx = []
  const stats = { governed: 0, blocked: 0, shield: 100 }

  let raf = 0
  let last = 0
  let running = false
  let safeIn = 0.4
  let threatIn = 1.0
  let lastKey = ''

  // ---------- reporting to React (only when a visible number changes) ----------
  function emit() {
    const shield = Math.round(stats.shield)
    const key = `${stats.governed}|${stats.blocked}|${shield}`
    if (key === lastKey) return
    lastKey = key
    onStats?.({ governed: stats.governed, blocked: stats.blocked, shield })
  }

  // ---------- size & layout ----------
  function resize() {
    const W = canvas.clientWidth
    const H = canvas.clientHeight
    if (!W || !H) return
    scene.dpr = Math.min(window.devicePixelRatio || 1, 2) // sharp on retina, capped for speed
    scene.W = W
    scene.H = H
    scene.scale = W < 520 ? 0.88 : 1
    canvas.width = Math.round(W * scene.dpr)
    canvas.height = Math.round(H * scene.dpr)
    ctx.setTransform(scene.dpr, 0, 0, scene.dpr, 0, 0)
    buckets.forEach((b, i) => b.layout(i, buckets.length, W, H))
    scene.lineY = buckets[0].top - Math.max(64, H * 0.15) // safety net: a chip must never get this low
    layoutScan()
    backdrop.resize(W, H, scene.dpr)
    for (const c of chips) c.x = clamp(c.x, c.w / 2 + 8, W - c.w / 2 - 8)
    if (!running) render()
  }

  /** Where chips are scanned: about a third of the way between the title's bottom and the buckets. */
  function layoutScan() {
    if (!buckets.length || !scene.H) return
    const base = scene.emitter ? scene.emitter.y : scene.H * 0.3
    scene.scanSpan = Math.max(120, buckets[0].top - base)
    scene.scanY = base + scene.scanSpan * 0.32
  }

  // ---------- creating things ----------
  function spawn(kind, x, y) {
    if (chips.length >= MAX_CHIPS || !scene.W) return null
    const label = pick(kind === 'threat' ? threatLabels : safeLabels)
    ctx.font = chipFont(scene.scale)
    const textWidth = ctx.measureText(label).width
    const w = textWidth + 52 * scene.scale
    // every chip comes out of the BOTTOM of the title (when we know where it is), anywhere along the word
    const e = scene.emitter
    const minX = w / 2 + 8
    const maxX = scene.W - w / 2 - 8
    const sx = x ?? (e ? clamp(rand(e.x0 + 20, e.x1 - 20), minX, maxX) : rand(minX + 8, maxX - 8))
    const sy = y ?? (e ? e.y : -20)
    const chip = new Chip({
      kind, label, scale: scene.scale, textWidth,
      x: sx, y: sy,
      target: kind === 'safe' ? pick(buckets) : null,
      scanAt: Math.max(sy + 70, scene.scanY + rand(-0.05, 0.08) * scene.scanSpan),
      goalX: rand(minX + 8, maxX - 8),
    })
    if (x !== undefined) { chip.age = 1; chip.scanAge = -2 } // hand-placed chips (static frame) skip the intro
    chips.push(chip)
    return chip
  }

  function burst(x, y, col, n) {
    for (let i = 0; i < n && fx.length < MAX_FX; i++) {
      const a = rand(0, 6.28)
      const s = rand(30, 130)
      fx.push(new Spark(x, y, Math.cos(a) * s, Math.sin(a) * s - 30, col, rand(0.4, 0.9)))
    }
  }

  /** The chip bursts into ~60 tiny particles that fly outward from where each piece of the chip was. */
  function dustBurst(chip) {
    const palette = [COLORS.threat, COLORS.threat, [255, 150, 160], COLORS.white, [255, 190, 120]]
    for (let i = 0; i < 60 && fx.length < MAX_FX; i++) {
      const px = chip.x + rand(-chip.w / 2, chip.w / 2) * 0.9 // start somewhere inside the chip
      const py = chip.y + rand(-chip.h / 2, chip.h / 2) * 0.9
      const a = Math.atan2(py - chip.y, px - chip.x) + rand(-0.6, 0.6) // mostly away from the centre
      const sp = rand(40, 210)
      fx.push(new Dust(px, py, Math.cos(a) * sp, Math.sin(a) * sp - 25, pick(palette), rand(0.45, 1.05), rand(1.4, 3)))
    }
  }

  // ---------- events the chips call ----------
  function catchSafe(chip) {
    chip.dead = true
    chip.target.flash = 1
    stats.governed++
    fx.push(new Popup(chip.target.x, chip.target.top - 6, '+1', chip.target.rgb, 11))
    burst(chip.target.x, chip.target.top + 2, chip.col, 10)
    onSound?.('ok')
    emit()
  }

  function destroyThreat(chip) {
    chip.dead = true
    if (reticle.target === chip) reticle.clear()
    dustBurst(chip) // the chip turns into lots of tiny particles
    fx.push(new Shockwave(chip.x, chip.y, chip.w, COLORS.threat))
    fx.push(new Shockwave(chip.x, chip.y, chip.w, COLORS.threat, { delay: 0.12 }))
    fx.push(new Ring(chip.x, chip.y, COLORS.gold, { from: 6, to: 20, ttl: 0.45 }))
    fx.push(new BlockedTag(chip.x, chip.y, chip.label, COLORS.threat))
    stats.blocked++
    onSound?.('block')
    emit()
  }

  /** A threat finished its scan: lock on and fire the laser by itself. */
  function autoBlock(chip) {
    chip.lock()
    if (reticle.target === chip) reticle.clear()
    fireLaser(chip)
    onSound?.('lock')
  }

  /** A safe chip finished its scan. */
  function verified(chip) {
    fx.push(new Popup(chip.x, chip.y - chip.h, 'VERIFIED', COLORS.safe, 8))
    fx.push(new Ring(chip.x, chip.y, COLORS.safe, { from: 6, to: 22, ttl: 0.4 }))
  }

  /** Shoot the laser: from a point under the title (a little random sideways) straight to the chip. */
  function fireLaser(chip) {
    // start inside the title letters, straight above the target (kept within the words' left/right edges)
    const e = scene.emitter
    const ox = e ? clamp(chip.x + rand(-10, 10), e.x0 + 14, e.x1 - 14) : clamp(chip.x, 12, scene.W - 12)
    const base = e ? e.y : scene.H * 0.38
    const oy = chip.y - base > 40 ? base : Math.max(0, chip.y - 40) // normally the bottom of the word
    lasers.push(new Laser(ox, oy, chip))
    onLaser?.()
  }

  function breach(chip) {
    chip.dead = true
    if (reticle.target === chip) reticle.clear()
    fracture(chip, fx)
    burst(chip.x, chip.y, COLORS.threat, 18)
    fx.push(new Ring(chip.x, chip.y, COLORS.threat, { to: 70, ttl: 0.8 }))
    fx.push(new Popup(chip.x, chip.y - chip.h, 'BREACH -12%', COLORS.threat, 10))
    stats.shield = Math.max(0, stats.shield - 12)
    onSound?.('breach')
    emit()
  }

  // ---------- the "raycaster": what is under the pointer? ----------
  function pickChip(x, y, pad, threat) {
    for (let i = chips.length - 1; i >= 0; i--) {
      const c = chips[i]
      if (c.state === 'fall' && !c.scanning && c.isThreat === threat && c.contains(x, y, pad)) return c
    }
    return null
  }

  // ---------- input (called by React) ----------
  function pointerMove(x, y, type) {
    if (type === 'touch') return
    const hit = pickChip(x, y, 10, true)
    reticle.set(hit)
    canvas.style.cursor = hit ? 'pointer' : 'crosshair'
  }

  function pointerDown(x, y, type) {
    const pad = type === 'touch' ? 24 : 12
    const threat = pickChip(x, y, pad, true)
    if (threat) {
      autoBlock(threat) // tapping just fires the laser earlier: untouched threats are scanned and lasered anyway
      return
    }
    const safe = pickChip(x, y, pad, false)
    if (safe) fx.push(new Popup(safe.x, safe.y - safe.h, 'VERIFIED - LET THROUGH', COLORS.safe, 8))
    else fx.push(new Ring(x, y, [120, 150, 220], { from: 4, to: 18, ttl: 0.35 })) // click feedback on empty space
  }

  function pointerLeave() {
    reticle.clear()
  }

  // ---------- one step of the world ----------
  function update(dt) {
    safeIn -= dt
    if (safeIn <= 0) { spawn('safe'); safeIn = rand(0.9, 1.6) }
    threatIn -= dt
    if (threatIn <= 0) { spawn('threat'); threatIn = rand(1.7, 3.1) }

    backdrop.update(dt)
    for (const b of buckets) b.update(dt)
    for (let i = chips.length - 1; i >= 0; i--) {
      chips[i].update(dt, scene)
      if (chips[i].dead) chips.splice(i, 1)
    }
    for (let i = lasers.length - 1; i >= 0; i--) {
      lasers[i].update(dt)
      if (lasers[i].dead) lasers.splice(i, 1)
    }
    for (let i = fx.length - 1; i >= 0; i--) {
      fx[i].update(dt)
      if (fx[i].dead) fx.splice(i, 1)
    }
    reticle.update(dt)
    if (stats.shield < 100) {
      stats.shield = Math.min(100, stats.shield + dt * 2)
      emit()
    }
  }

  // ---------- paint everything, back to front ----------
  function render() {
    const { W, H } = scene
    ctx.clearRect(0, 0, W, H)
    backdrop.draw(ctx)

    // gold floor line under the buckets
    ctx.strokeStyle = 'rgba(224,178,74,.55)'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(0, H - 5)
    ctx.lineTo(W, H - 5)
    ctx.stroke()

    for (const b of buckets) b.draw(ctx)
    for (const l of lasers) l.draw(ctx)
    for (const c of chips) c.draw(ctx)
    for (const f of fx) f.draw(ctx)
    reticle.draw(ctx)
  }

  // ---------- the loop ----------
  function frame(t) {
    if (!running) return
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016) // cap: a lag spike must not teleport chips
    last = t
    update(dt)
    render()
    raf = requestAnimationFrame(frame)
  }

  return {
    resize,
    start() {
      if (running) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(frame)
    },
    stop() {
      running = false
      cancelAnimationFrame(raf)
    },
    destroy() {
      running = false
      cancelAnimationFrame(raf)
    },
    /** The page tells us where the bottom of the title is (laser start height). */
    setEmitter(e) {
      scene.emitter = e
      layoutScan()
    },
    pointerMove,
    pointerDown,
    pointerLeave,
    /** "Reduce motion": draw one still, nicely arranged frame instead of running the loop. */
    renderStatic() {
      chips.length = 0
      lasers.length = 0
      fx.length = 0
      const { W, H } = scene
      if (!W) return
      spawn('safe', W * 0.2, H * 0.42)
      spawn('safe', W * 0.74, H * 0.3)
      const t1 = spawn('threat', W * 0.62, H * 0.52)
      spawn('threat', W * 0.3, H * 0.24)
      reticle.set(t1)
      reticle.update(1)
      render()
    },
  }
}
