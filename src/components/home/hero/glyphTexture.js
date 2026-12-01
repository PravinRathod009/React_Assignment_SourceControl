// Builds the "code symbols" picture that shows INSIDE the gold title letters.
// It is a tiny SVG (a tile of random symbols) turned into a data-URI, so it needs no image file.
const SYMBOLS = '/*_^<~1];{:@#$=|}[%&\\-+>0.'
const esc = (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c] || c)

// seeded random so the pattern is the same on every load
function rng(seed) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const GLYPH_TILE = 240

export function glyphTexture() {
  const rand = rng(7)
  const cell = 15
  const n = GLYPH_TILE / cell
  let rows = ''
  for (let r = 0; r < n; r++) {
    let spans = ''
    for (let c = 0; c < n; c++) {
      const ch = SYMBOLS[(rand() * SYMBOLS.length) | 0]
      // most symbols dark brown, some pale, so the letters look engraved
      const fill = rand() < 0.72 ? 'rgba(78,46,0,.62)' : 'rgba(255,246,205,.7)'
      spans += `<tspan fill="${fill}">${esc(ch)}</tspan>`
    }
    rows += `<text x="0" y="${r * cell + 12}" textLength="${GLYPH_TILE}" lengthAdjust="spacing">${spans}</text>`
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${GLYPH_TILE}" height="${GLYPH_TILE}" font-family="monospace" font-size="13" font-weight="700">${rows}</svg>`
  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`
}
