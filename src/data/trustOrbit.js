/**
 * Data for the "AI Should Earn Your Trust" diagram (components/graphics/TrustOrbit.jsx).
 * Two layouts share the same words: WIDE (tablet/desktop) and COMPACT (phones).
 * Every number is a position in that layout's SVG viewBox, so nothing here depends on screen size.
 *
 *   arc    : an ellipse the five round "pillars" sit on (angles in degrees, 90 = top)
 *   center : the dark "AI Trust" card all lines run into
 *   cards  : three square side cards
 *   hands  : where the robot's hand and the woman's hand meet (the spark)
 *   art    : the robot and the people (cut-outs of the reference picture): position, size, glide distance
 */

export const ORBIT_COPY = {
  title: 'AI Should Earn Your',
  accent: 'Trust.',
  body: 'SourceControl helps people and organizations compare, govern, trace and improve AI across every model, application, and decision.',
}

const PILLARS = [
  { id: 'secure', label: 'Secure', icon: 'lock' },
  { id: 'fair', label: 'Fair', icon: 'scale' },
  { id: 'transparent', label: 'Transparent', icon: 'search' },
  { id: 'reliable', label: 'Reliable', icon: 'shield' },
  { id: 'responsible', label: 'Responsible', icon: 'users' },
]

/** point on an ellipse, angle in degrees (0 = right, 90 = top) */
export const onEllipse = (cx, cy, rx, ry, deg) => {
  const a = (deg * Math.PI) / 180
  return { x: +(cx + rx * Math.cos(a)).toFixed(1), y: +(cy - ry * Math.sin(a)).toFixed(1) }
}

function build({ vb, crop, k, arc, angles, r, labelSize, center, cards, hands, art }) {
  const nodes = PILLARS.map((p, i) => ({ ...p, ...onEllipse(arc.cx, arc.cy, arc.rx, arc.ry, angles[i]), r }))
  const a0 = onEllipse(arc.cx, arc.cy, arc.rx, arc.ry, arc.from)
  const a1 = onEllipse(arc.cx, arc.cy, arc.rx, arc.ry, arc.to)
  // clockwise on screen: starts at the left, rises over the top, ends at the right
  const arcPath = `M${a0.x} ${a0.y} A${arc.rx} ${arc.ry} 0 0 1 ${a1.x} ${a1.y}`
  return { vb, crop, k, nodes, arcPath, labelSize, center, cards, hands, art }
}

/* WIDE uses the coordinates of the reference picture (1670 x 942) so the robot and people line up exactly. */
export const WIDE = build({
  vb: [1670, 942],
  crop: 185, // empty space at the top that is cut off (viewBox starts lower)
  k: 1.67, // stroke / dot size multiplier (the old layout was 1000 wide)
  arc: { cx: 835, cy: 449, rx: 450, ry: 179, from: 172, to: 8 },
  angles: [160, 125, 90, 55, 20],
  r: 68,
  labelSize: 19,
  center: { x: 835, y: 563, w: 250, h: 217, label: 'AI Trust' },
  cards: [
    { id: 'reliable2', label: 'Reliable', icon: 'shield', x: 499, y: 563, w: 162, h: 130, side: 'left' },
    { id: 'responsible2', label: 'Responsible', icon: 'users', x: 1171, y: 563, w: 167, h: 130, side: 'right' },
    { id: 'human', label: 'Human Trust', icon: 'users', x: 549, y: 756, w: 166, h: 132, side: 'left' },
  ],
  hands: { x: 835, y: 790 },
  art: {
    robot: { x: 0, y: 345, w: 862, h: 597, dx: 16 },
    people: { x: 826, y: 380, w: 844, h: 562, dx: -16 },
  },
})

export const COMPACT = build({
  vb: [360, 670],
  crop: 88,
  k: 1,
  arc: { cx: 180, cy: 268, rx: 150, ry: 132, from: 168, to: 12 },
  angles: [155, 122, 90, 58, 25],
  r: 35,
  labelSize: 9,
  center: { x: 180, y: 350, w: 130, h: 120, label: 'AI Trust' },
  cards: [
    { id: 'reliable2', label: 'Reliable', icon: 'shield', x: 58, y: 352, w: 84, h: 84, side: 'left' },
    { id: 'responsible2', label: 'Responsible', icon: 'users', x: 302, y: 352, w: 84, h: 84, side: 'right' },
    { id: 'human', label: 'Human Trust', icon: 'users', x: 92, y: 470, w: 96, h: 84, side: 'left' },
  ],
  hands: { x: 176, y: 631 },
  art: {
    robot: { x: -24, y: 520, w: 200, h: 138.5, dx: 6 },
    people: { x: 178, y: 541, w: 190, h: 126.5, dx: -6 },
  },
})
