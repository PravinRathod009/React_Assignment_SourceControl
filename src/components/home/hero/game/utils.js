// Tiny helpers shared by every game file.
export const rand = (a, b) => a + Math.random() * (b - a)
export const pick = (arr) => arr[(Math.random() * arr.length) | 0]
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
export const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`
export const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

// Colours used by the game (RGB triplets so we can add alpha anywhere).
export const COLORS = {
  threat: [255, 72, 98],
  safe: [255, 196, 52],
  gold: [224, 178, 74],
  white: [255, 255, 255],
}

export const chipFont = (scale) => `600 ${12 * scale}px "Inter Variable", system-ui, sans-serif`

/** Rounded rectangle path. (ctx.roundRect is missing in older Safari, so we draw it by hand.) */
export function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}
