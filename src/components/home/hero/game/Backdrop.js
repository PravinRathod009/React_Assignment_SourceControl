import { clamp, rand, rgba } from './utils'

const GLYPHS = '/*_^<~1];{:@#$=|}[%&\\-+>0.'
const CELL_W = 13
const CELL_H = 17

/**
 * The background: a field of tiny code symbols, drifting stars, floating diamonds and a perspective floor.
 * Speed trick: the symbols are painted ONCE onto a hidden canvas (`layer`). Every frame we only copy that
 * picture (one drawImage) and re-paint a handful of cells so the code looks alive.
 */
export class Backdrop {
  constructor() {
    this.layer = document.createElement('canvas')
    this.lctx = this.layer.getContext('2d')
    this.cols = 0
    this.rows = 0
    this.W = 0
    this.H = 0
    this.t = 0
    this.flickerIn = 0
    this.stars = []
    this.diamonds = []
  }

  resize(W, H, dpr) {
    this.W = W
    this.H = H
    this.cols = Math.ceil(W / CELL_W)
    this.rows = Math.ceil(H / CELL_H)
    this.layer.width = Math.round(W * dpr)
    this.layer.height = Math.round(H * dpr)
    this.lctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    this.lctx.font = '11px "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace'
    this.lctx.textAlign = 'center'
    this.lctx.textBaseline = 'middle'
    for (let r = 0; r < this.rows; r++) for (let c = 0; c < this.cols; c++) this.paintCell(c, r)

    const n = clamp(Math.round((W * H) / 9000), 24, 90)
    this.stars = Array.from({ length: n }, () => ({
      x: rand(0, W), y: rand(0, H), s: Math.random() < 0.12 ? 2 : 1,
      vy: rand(2, 9), ph: rand(0, 6.28),
      col: Math.random() < 0.18 ? [255, 170, 60] : [140, 180, 255],
    }))
    this.diamonds = Array.from({ length: 3 }, () => ({
      x: rand(W * 0.1, W * 0.9), y: rand(H * 0.2, H * 0.8), s: rand(12, 20), rot: rand(0, 6), vr: rand(-0.15, 0.15), vy: rand(-4, 4),
    }))
  }

  paintCell(c, r) {
    const g = this.lctx
    const x = c * CELL_W
    const y = r * CELL_H
    g.clearRect(x, y, CELL_W, CELL_H)
    g.fillStyle = `rgba(120,150,215,${rand(0.05, 0.2).toFixed(3)})`
    g.fillText(GLYPHS[(Math.random() * GLYPHS.length) | 0], x + CELL_W / 2, y + CELL_H / 2)
  }

  update(dt) {
    this.t += dt
    this.flickerIn -= dt
    if (this.flickerIn <= 0) {
      this.flickerIn = 0.09
      for (let i = 0; i < 6; i++) this.paintCell((Math.random() * this.cols) | 0, (Math.random() * this.rows) | 0)
    }
    for (const s of this.stars) {
      s.y += s.vy * dt
      if (s.y > this.H) { s.y = -2; s.x = rand(0, this.W) }
    }
    for (const d of this.diamonds) {
      d.rot += d.vr * dt
      d.y += d.vy * dt
      if (d.y < -30) d.y = this.H + 20
      if (d.y > this.H + 30) d.y = -20
    }
  }

  draw(ctx) {
    ctx.drawImage(this.layer, 0, 0, this.W, this.H)

    for (const s of this.stars) {
      ctx.fillStyle = rgba(s.col, 0.35 + 0.45 * Math.sin(this.t * 1.6 + s.ph))
      ctx.fillRect(s.x, s.y, s.s, s.s)
    }
    ctx.strokeStyle = 'rgba(140,175,255,.16)'
    ctx.lineWidth = 1
    for (const d of this.diamonds) {
      ctx.save()
      ctx.translate(d.x, d.y)
      ctx.rotate(d.rot + Math.PI / 4)
      ctx.strokeRect(-d.s / 2, -d.s / 2, d.s, d.s)
      ctx.restore()
    }

    // perspective floor lines (denser toward the bottom)
    ctx.strokeStyle = 'rgba(90,130,230,.16)'
    for (let i = 0; i < 6; i++) {
      const y = this.H - 4 - i * i * 2.6
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(this.W, y)
      ctx.stroke()
    }
  }
}
