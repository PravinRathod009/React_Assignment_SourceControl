import { COLORS, rgba } from './utils'

/** Four square corner brackets (+ tick marks) around a rectangle. `pad` = how far they sit from the rectangle. */
export function drawBrackets(ctx, x, y, w, h, pad, color, alpha, lineWidth) {
  const arm = 9
  const hw = w / 2 + pad
  const hh = h / 2 + pad
  ctx.save()
  ctx.lineCap = 'square'
  ctx.lineJoin = 'miter'
  ctx.strokeStyle = rgba(color, alpha)
  ctx.lineWidth = lineWidth
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cx = x + sx * hw
      const cy = y + sy * hh
      ctx.beginPath()
      ctx.moveTo(cx - sx * arm, cy)
      ctx.lineTo(cx, cy)
      ctx.lineTo(cx, cy - sy * arm)
      ctx.stroke()
    }
  }
  // small crosshair ticks at the middle of each side
  ctx.lineWidth = 1.2
  ctx.globalAlpha = 0.7
  ctx.beginPath()
  ctx.moveTo(x, y - hh - 4); ctx.lineTo(x, y - hh + 2)
  ctx.moveTo(x, y + hh + 4); ctx.lineTo(x, y + hh - 2)
  ctx.moveTo(x - hw - 4, y); ctx.lineTo(x - hw + 2, y)
  ctx.moveTo(x + hw + 4, y); ctx.lineTo(x + hw - 2, y)
  ctx.stroke()
  ctx.restore()
}

/**
 * The hover lock-on: red square corners that glide from wide to tight around the threat under the pointer.
 * (After a click the chip draws its own white brackets, see Chip.js, so several chips can be locked at once.)
 */
export class Reticle {
  constructor() {
    this.target = null
    this.k = 1 // 1 = wide open, 0 = hugging the chip
    this.alpha = 0
    this.rect = { x: 0, y: 0, w: 0, h: 0 }
  }

  set(target) {
    if (target !== this.target) this.k = 1 // new target: start wide again
    this.target = target
  }

  clear() {
    this.target = null
  }

  update(dt) {
    const t = this.target
    if (t && !t.dead && t.state === 'fall') {
      this.rect.x = t.x
      this.rect.y = t.y
      this.rect.w = t.w
      this.rect.h = t.h
      this.k += (0 - this.k) * Math.min(1, dt * 12)
      this.alpha = Math.min(1, this.alpha + dt * 10)
    } else {
      this.target = null
      this.alpha = Math.max(0, this.alpha - dt * 8)
    }
  }

  draw(ctx) {
    if (this.alpha <= 0.01) return
    const { x, y, w, h } = this.rect
    drawBrackets(ctx, x, y, w, h, 5 + this.k * 20, COLORS.threat, this.alpha, 1.8)
  }
}
