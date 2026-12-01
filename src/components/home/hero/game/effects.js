import { rand, rgba } from './utils'

/** Small square spark. */
export class Spark {
  constructor(x, y, vx, vy, col, ttl) {
    Object.assign(this, { x, y, vx, vy, col, ttl, life: 0, dead: false, size: rand(2, 4) })
  }
  update(dt) {
    this.life += dt
    if (this.life > this.ttl) { this.dead = true; return }
    this.vy += 160 * dt
    this.x += this.vx * dt
    this.y += this.vy * dt
  }
  draw(ctx) {
    ctx.fillStyle = rgba(this.col, 1 - this.life / this.ttl)
    ctx.fillRect(this.x, this.y, this.size, this.size)
  }
}

/** A tiny dust particle: flies outward, slows down (drag), falls a little and fades. Used for the threat burst. */
export class Dust {
  constructor(x, y, vx, vy, col, ttl, size) {
    Object.assign(this, { x, y, vx, vy, col, ttl, size, life: 0, dead: false })
  }
  update(dt) {
    this.life += dt
    if (this.life > this.ttl) { this.dead = true; return }
    const drag = Math.max(0, 1 - 2.2 * dt)
    this.vx *= drag
    this.vy = this.vy * drag + 70 * dt
    this.x += this.vx * dt
    this.y += this.vy * dt
  }
  draw(ctx) {
    const k = 1 - this.life / this.ttl
    const s = this.size * (0.45 + 0.55 * k) // shrinks as it fades
    ctx.fillStyle = rgba(this.col, Math.min(1, k * 1.6))
    ctx.fillRect(this.x - s / 2, this.y - s / 2, s, s)
  }
}

/** Expanding circle (shockwave). */
export class Ring {
  constructor(x, y, col, { from = 8, to = 46, ttl = 0.6 } = {}) {
    Object.assign(this, { x, y, col, from, to, ttl, life: 0, dead: false })
  }
  update(dt) {
    this.life += dt
    if (this.life > this.ttl) this.dead = true
  }
  draw(ctx) {
    const k = this.life / this.ttl
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.from + k * (this.to - this.from), 0, Math.PI * 2)
    ctx.strokeStyle = rgba(this.col, 1 - k)
    ctx.lineWidth = 1.5
    ctx.stroke()
  }
}

/** Floating text that rises and fades ("+1", "DESTROYED", "BREACH -12%"). */
export class Popup {
  constructor(x, y, text, col, size = 10) {
    Object.assign(this, { x, y, text, col, size, life: 0, ttl: 0.9, dead: false })
  }
  update(dt) {
    this.life += dt
    if (this.life > this.ttl) this.dead = true
  }
  draw(ctx) {
    const k = this.life / this.ttl
    ctx.font = `700 ${this.size}px "Inter Variable", system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = rgba(this.col, 1 - k)
    ctx.fillText(this.text, this.x, this.y - k * 22)
  }
}

/** Flattened ellipse that grows outward (the shockwave when a threat is destroyed). */
export class Shockwave {
  constructor(x, y, w, col, { delay = 0 } = {}) {
    Object.assign(this, { x, y, w, col, delay, life: 0, ttl: 0.7, dead: false })
  }
  update(dt) {
    if (this.delay > 0) { this.delay -= dt; return }
    this.life += dt
    if (this.life > this.ttl) this.dead = true
  }
  draw(ctx) {
    if (this.delay > 0) return
    const k = this.life / this.ttl
    const rx = this.w * (0.35 + 0.65 * k)
    ctx.beginPath()
    ctx.ellipse(this.x, this.y, rx, rx * 0.58, 0, 0, Math.PI * 2)
    ctx.strokeStyle = rgba(this.col, 0.9 * (1 - k))
    ctx.lineWidth = 1.6
    ctx.stroke()
  }
}

/** "BLOCKED" with the name of the destroyed threat underneath it. */
export class BlockedTag {
  constructor(x, y, label, col) {
    Object.assign(this, { x, y, label, col, life: 0, ttl: 1.2, dead: false })
  }
  update(dt) {
    this.life += dt
    if (this.life > this.ttl) this.dead = true
  }
  draw(ctx) {
    const k = this.life / this.ttl
    const a = k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3
    const y = this.y - k * 8
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '800 11px "Inter Variable", system-ui, sans-serif'
    ctx.fillStyle = rgba(this.col, a)
    ctx.fillText('BLOCKED', this.x, y)
    ctx.font = '500 10px "Inter Variable", system-ui, sans-serif'
    ctx.fillStyle = `rgba(214,222,240,${a * 0.9})`
    ctx.fillText(this.label, this.x, y + 14)
  }
}
