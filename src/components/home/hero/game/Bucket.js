import { hexToRgb, rgba } from './utils'

/** One of the four collection buckets at the bottom (GATEWAY, MODELS, JUDGE, CANVAS). */
export class Bucket {
  constructor({ label, color }) {
    this.label = label
    this.rgb = hexToRgb(color)
    this.flash = 0 // 1 right after catching something, fades to 0
    this.x = 0
    this.w = 0
    this.h = 0
    this.top = 0
  }

  /** Where this bucket sits: evenly spaced, sizes follow the canvas size. */
  layout(i, n, W, H) {
    this.w = Math.max(54, Math.min(120, W / n - 18))
    this.h = Math.max(34, Math.min(50, H * 0.1))
    this.top = H - this.h - 6
    this.x = (W * (i + 0.5)) / n
  }

  update(dt) {
    this.flash = Math.max(0, this.flash - dt * 2.4)
  }

  draw(ctx) {
    const { x, w, h, top, rgb, flash } = this
    const bottomW = w * 0.78
    ctx.beginPath()
    ctx.moveTo(x - w / 2, top)
    ctx.lineTo(x + w / 2, top)
    ctx.lineTo(x + bottomW / 2, top + h)
    ctx.lineTo(x - bottomW / 2, top + h)
    ctx.closePath()
    ctx.fillStyle = rgba(rgb, 0.1 + flash * 0.3)
    ctx.fill()
    ctx.strokeStyle = rgba(rgb, 0.7 + flash * 0.3)
    ctx.lineWidth = 1.6 + flash
    ctx.stroke()
    // bright rim on top
    ctx.beginPath()
    ctx.moveTo(x - w / 2 - 2, top)
    ctx.lineTo(x + w / 2 + 2, top)
    ctx.strokeStyle = rgba(rgb, 1)
    ctx.lineWidth = 2.4
    ctx.stroke()
    ctx.fillStyle = rgba(rgb, 0.95)
    ctx.font = '700 8px "Inter Variable", system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(this.label, x, top + h * 0.58)
  }
}
