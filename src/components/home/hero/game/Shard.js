import { rand, rgba } from './utils'

/** One triangular piece of a broken chip. It flies outward, spins, falls and fades. */
export class Shard {
  constructor({ x, y, verts, vx, vy, vr, col }) {
    this.x = x
    this.y = y
    this.verts = verts // corner points relative to the shard's own centre
    this.vx = vx
    this.vy = vy
    this.vr = vr
    this.rot = 0
    this.col = col
    this.life = 0
    this.ttl = rand(0.7, 1.1)
    this.dead = false
  }

  update(dt) {
    this.life += dt
    if (this.life > this.ttl) { this.dead = true; return }
    this.vy += 300 * dt
    this.x += this.vx * dt
    this.y += this.vy * dt
    this.rot += this.vr * dt
  }

  draw(ctx) {
    const a = 1 - this.life / this.ttl
    ctx.save()
    ctx.translate(this.x, this.y)
    ctx.rotate(this.rot)
    ctx.beginPath()
    ctx.moveTo(this.verts[0][0], this.verts[0][1])
    ctx.lineTo(this.verts[1][0], this.verts[1][1])
    ctx.lineTo(this.verts[2][0], this.verts[2][1])
    ctx.closePath()
    ctx.fillStyle = `rgba(46,6,16,${0.9 * a})`
    ctx.fill()
    ctx.strokeStyle = rgba(this.col, a)
    ctx.lineWidth = 1.2
    ctx.stroke()
    ctx.restore()
  }
}

/**
 * Break a chip into 16 triangles: cut its rectangle into a 4x2 grid, split every cell
 * along a random diagonal, and throw each piece away from the chip's centre.
 */
export function fracture(chip, fx) {
  const cols = 4
  const rows = 2
  const cw = chip.w / cols
  const rh = chip.h / rows
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x0 = chip.x - chip.w / 2 + c * cw
      const y0 = chip.y - chip.h / 2 + r * rh
      const A = [x0, y0], B = [x0 + cw, y0], C = [x0 + cw, y0 + rh], D = [x0, y0 + rh]
      const tris = Math.random() < 0.5 ? [[A, B, C], [A, C, D]] : [[A, B, D], [B, C, D]]
      for (const t of tris) {
        const cx = (t[0][0] + t[1][0] + t[2][0]) / 3
        const cy = (t[0][1] + t[1][1] + t[2][1]) / 3
        const dx = cx - chip.x
        const dy = cy - chip.y
        const len = Math.hypot(dx, dy) || 1
        const speed = rand(60, 170)
        fx.push(new Shard({
          x: cx, y: cy,
          verts: t.map((p) => [p[0] - cx, p[1] - cy]),
          vx: (dx / len) * speed + rand(-20, 20),
          vy: (dy / len) * speed - rand(20, 80),
          vr: rand(-9, 9),
          col: chip.col,
        }))
      }
    }
  }
}
