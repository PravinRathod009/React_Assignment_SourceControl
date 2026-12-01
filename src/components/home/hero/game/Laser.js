/**
 * The laser that destroys a threat. It is fired from under the title and goes straight to the locked chip.
 *   0 - 0.08s : the beam grows from the emitter to the chip
 *   until the chip breaks : the beam stays on (with a little flicker)
 *   after it breaks : the beam fades out in 0.14s
 */
export class Laser {
  constructor(ox, oy, chip) {
    this.ox = ox
    this.oy = oy
    this.chip = chip
    this.t = 0
    this.fade = 0
    this.dead = false
  }

  update(dt) {
    this.t += dt
    if (this.chip.dead) {
      this.fade += dt
      if (this.fade > 0.14) this.dead = true
    }
  }

  draw(ctx) {
    const { ox, oy, chip } = this
    const k = Math.min(1, this.t / 0.08)
    const ease = 1 - (1 - k) * (1 - k) // fast start, soft stop
    const a = chip.dead ? 1 - this.fade / 0.14 : 1
    const ex = ox + (chip.x - ox) * ease
    const ey = oy + (chip.y - oy) * ease
    const flick = 0.85 + Math.random() * 0.15

    ctx.save()
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(ox, oy)
    ctx.lineTo(ex, ey)
    // three strokes on top of each other = soft glow, red body, white-hot core
    ctx.strokeStyle = `rgba(255,72,98,${0.16 * a})`
    ctx.lineWidth = 14 * flick
    ctx.stroke()
    ctx.strokeStyle = `rgba(255,96,116,${0.45 * a})`
    ctx.lineWidth = 6 * flick
    ctx.stroke()
    ctx.strokeStyle = `rgba(255,232,236,${0.95 * a})`
    ctx.lineWidth = 2
    ctx.stroke()

    // glowing orb where the beam leaves the emitter
    const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, 16)
    g.addColorStop(0, `rgba(255,210,218,${0.95 * a})`)
    g.addColorStop(0.4, `rgba(255,72,98,${0.55 * a})`)
    g.addColorStop(1, 'rgba(255,72,98,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(ox, oy, 16, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
}
