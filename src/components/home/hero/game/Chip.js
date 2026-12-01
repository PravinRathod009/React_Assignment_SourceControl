import { COLORS, chipFont, rand, rgba, roundRectPath } from './utils'
import { drawBrackets } from './Reticle'

const SCAN_TIME = 0.6 // the scan beam sweeps down and back up over the chip
const LOCK_TIME = 0.2 // laser is on, white square brackets slam shut
const GLITCH_TIME = 0.12 // label scrambles, chip fades, then it breaks
const SCRAMBLE = '/*_^<~1];{:@#$=|}[%&\\-+>0'
const scramble = (s) => Array.from(s, (ch) => (ch === ' ' ? ' ' : SCRAMBLE[(Math.random() * SCRAMBLE.length) | 0])).join('')

/**
 * A falling item. Every chip is born at the bottom of the title and is SCANNED once on its way down.
 *   threat: scan -> laser (automatic, tapping just makes it earlier) -> glitch -> fracture
 *   safe  : scan -> "verified" -> keeps flying into its bucket
 * A falling item. Two kinds:
 *   'threat' (red, warning icon)  -> the player must click it before it crosses the breach line
 *   'safe'   (gold, check icon)   -> a verified result; it flies into a bucket on its own
 *
 * A threat's states:  'fall' -> (click) -> 'locked' -> 'glitch' -> destroyed by the scene
 *   locked : laser fires from the title, white square corners close in
 *   glitch : the label turns into random symbols and the chip fades, then it fractures
 */
export class Chip {
  constructor({ kind, label, x, y, scale, textWidth, target, scanAt, goalX }) {
    this.kind = kind
    this.label = label
    this.shown = null // scrambled text while glitching
    this.x = x
    this.y = y
    this.scale = scale
    this.h = 30 * scale
    this.w = textWidth + 52 * scale
    this.font = chipFont(scale)
    this.col = kind === 'threat' ? COLORS.threat : COLORS.safe
    this.target = target || null // safe chips remember which bucket they will land in
    this.vy = kind === 'threat' ? rand(34, 58) : rand(50, 80) // start speed (px/s)
    this.gravity = kind === 'threat' ? 16 : 30 // threats fall slower so there is time to click them
    this.ph = rand(0, 6.28) // sway phase
    this.sway = rand(6, 14)
    this.state = 'fall'
    this.lockT = 0
    this.lockAge = 0
    this.glitchT = 0
    this.scrambleIn = 0
    this.dead = false
    this.age = 0 // seconds since it came out of the title (used for the fade-in)
    this.scanAt = scanAt // the height where the scan starts
    this.scanAge = -1 // -1 = not scanned yet, 0..SCAN_TIME = scanning, -2 = done
    this.goalX = goalX ?? x // threats drift toward this x while falling (spreads them across the screen)
  }

  get scanning() {
    return this.scanAge >= 0 && this.scanAge < SCAN_TIME
  }

  get isThreat() {
    return this.kind === 'threat'
  }

  /** Is the point (px,py) over this chip? `pad` makes the target bigger (useful for fingers). */
  contains(px, py, pad = 0) {
    return Math.abs(px - this.x) <= this.w / 2 + pad && Math.abs(py - this.y) <= this.h / 2 + pad
  }

  lock() {
    this.state = 'locked'
    this.lockT = LOCK_TIME
    this.lockAge = 0
  }

  update(dt, scene) {
    this.age += dt
    if (this.state !== 'fall') {
      // a locked chip stops moving; just run its little timeline
      this.lockAge += dt
      if (this.state === 'locked') {
        this.lockT -= dt
        if (this.lockT <= 0) { this.state = 'glitch'; this.glitchT = GLITCH_TIME; this.scrambleIn = 0 }
      } else {
        this.scrambleIn -= dt
        if (this.scrambleIn <= 0) { this.scrambleIn = 0.04; this.shown = scramble(this.label) }
        this.glitchT -= dt
        if (this.glitchT <= 0) scene.destroyThreat(this)
      }
      return
    }

    // scan: starts at `scanAt`. A threat stops while it is scanned, then the laser destroys it.
    if (this.scanAge === -1 && this.y >= this.scanAt) this.scanAge = 0
    if (this.scanAge >= 0) {
      this.scanAge += dt
      if (this.scanAge >= SCAN_TIME) {
        if (this.isThreat) { scene.autoBlock(this); return } // lock + laser, no tap needed
        this.scanAge = -2
        scene.verified(this)
      } else if (this.isThreat) return
    }

    // gravity: speed grows, position follows speed
    this.vy += this.gravity * dt
    this.y += this.vy * dt
    this.ph += dt * 2

    if (this.kind === 'safe') {
      // glide toward the chosen bucket (a little sway first, so it looks alive)
      this.x += (this.target.x - this.x) * Math.min(1, dt * (this.age > 0.5 ? 1.4 : 0.3))
      this.x += Math.sin(this.ph) * this.sway * dt
      if (this.y + this.h / 2 >= this.target.top + 4) scene.catchSafe(this)
    } else {
      this.x += (this.goalX - this.x) * Math.min(1, dt * 0.9) + Math.sin(this.ph * 1.4) * this.sway * dt
      if (this.y >= scene.lineY) scene.breach(this) // safety net only: scanning stops threats long before this
    }
  }

  draw(ctx) {
    const { w, h, col, scale: s, x, y } = this
    const targeted = this.state !== 'fall'
    const glitch = this.state === 'glitch'
    const left = x - w / 2
    const top = y - h / 2
    const r = h * 0.42

    ctx.save()
    ctx.globalAlpha = Math.min(1, this.age / 0.35) * (glitch ? 0.6 : 1) // fades in as it comes out of the title

    // neon glow = two wide faint outlines (much cheaper than shadowBlur)
    roundRectPath(ctx, left - 3, top - 3, w + 6, h + 6, r + 3)
    ctx.strokeStyle = rgba(col, 0.14)
    ctx.lineWidth = 6
    ctx.stroke()
    roundRectPath(ctx, left, top, w, h, r)
    ctx.fillStyle = targeted ? 'rgba(128,112,126,.9)' : this.isThreat ? 'rgba(46,6,16,.9)' : 'rgba(44,30,4,.9)'
    ctx.fill()
    ctx.strokeStyle = rgba(targeted ? COLORS.white : col, 0.95)
    ctx.lineWidth = 1.6
    ctx.stroke()
    roundRectPath(ctx, left + 3, top + 3, w - 6, h - 6, r - 3)
    ctx.strokeStyle = rgba(col, 0.28)
    ctx.lineWidth = 1
    ctx.stroke()

    // icon
    const ix = left + h * 0.62
    ctx.strokeStyle = rgba(col, 1)
    ctx.fillStyle = rgba(col, 1)
    ctx.lineWidth = 1.6 * s
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    if (this.isThreat) {
      ctx.beginPath()
      ctx.moveTo(ix, y - 7.5 * s)
      ctx.lineTo(ix + 8 * s, y + 6.5 * s)
      ctx.lineTo(ix - 8 * s, y + 6.5 * s)
      ctx.closePath()
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(ix, y - 2.5 * s)
      ctx.lineTo(ix, y + 1.5 * s)
      ctx.stroke()
      ctx.fillRect(ix - 0.8 * s, y + 3.2 * s, 1.6 * s, 1.6 * s)
    } else {
      ctx.beginPath()
      ctx.arc(ix, y, 8 * s, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(ix - 3.6 * s, y + 0.2 * s)
      ctx.lineTo(ix - 1 * s, y + 3 * s)
      ctx.lineTo(ix + 4 * s, y - 3 * s)
      ctx.stroke()
    }

    // label (random symbols while glitching)
    ctx.font = this.font
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = 'rgba(255,255,255,.93)'
    ctx.fillText(glitch && this.shown ? this.shown : this.label, left + h * 0.62 + 15 * s, y + 0.5)
    ctx.restore()

    if (this.scanning) this.drawScan(ctx)

    // white square brackets that close in on a targeted chip
    if (targeted) {
      const open = Math.max(0, 1 - this.lockAge / 0.1)
      drawBrackets(ctx, x, y, w, h, 5 + open * 20, COLORS.white, 1, 2.6)
    }
  }

  /** The scan effect: a bright line sweeps down and back up over the chip, with a soft trail and a tiny caption. */
  drawScan(ctx) {
    const { x, y, w, h } = this
    const p = this.scanAge / SCAN_TIME
    const q = p < 0.5 ? p * 2 : 2 - p * 2 // 0 -> 1 -> 0
    const left = x - w / 2 - 8
    const width = w + 16
    const top = y - h / 2 - 6
    const ly = top + q * (h + 12)
    const col = this.isThreat ? COLORS.threat : [110, 236, 255]
    const dir = p < 0.5 ? -1 : 1 // trail sits behind the moving line

    ctx.save()
    const g = ctx.createLinearGradient(0, ly, 0, ly + dir * 16)
    g.addColorStop(0, rgba(col, 0.34))
    g.addColorStop(1, rgba(col, 0))
    ctx.fillStyle = g
    ctx.fillRect(left, dir < 0 ? ly - 16 : ly, width, 16)
    ctx.strokeStyle = rgba(col, 0.28) // wide faint line = glow
    ctx.lineWidth = 6
    ctx.beginPath(); ctx.moveTo(left, ly); ctx.lineTo(left + width, ly); ctx.stroke()
    ctx.strokeStyle = rgba(this.isThreat ? [255, 220, 226] : [220, 250, 255], 0.95) // bright core
    ctx.lineWidth = 1.8
    ctx.beginPath(); ctx.moveTo(left, ly); ctx.lineTo(left + width, ly); ctx.stroke()
    ctx.font = '700 8px Inter Variable, system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillStyle = rgba(col, 0.95)
    ctx.fillText(this.isThreat ? 'SCANNING . THREAT' : 'SCANNING', x, top - 5)
    ctx.restore()

    if (this.isThreat) drawBrackets(ctx, x, y, w, h, 5 + Math.max(0, 1 - this.scanAge / 0.35) * 18, COLORS.threat, 0.95, 2)
  }
}
