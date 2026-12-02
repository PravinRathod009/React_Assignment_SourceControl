import { useId, useRef } from 'react'
import { Handshake, Lock, Scale, Search, Shield, ShieldCheck, Users } from 'lucide-react'
import FlowDot from './FlowDot'
import TrustHands from './TrustHands'
import { useSvgAnimation } from '../../hooks/useSvgAnimation'

/**
 * The animated "AI Trust" diagram: five pillars on an arc, three side cards, the dark "AI Trust" card,
 * and the robot reaching toward the people.
 *
 * How the motion works (read this when you explain it):
 *   1. ENTRANCE (CSS, runs once when the section scrolls into view): the arc draws itself with
 *      stroke-dashoffset, then every pillar/card/center pops in one after another (--i = order).
 *   2. MOTION PATH (SVG <animateMotion>): glowing dots travel along each dotted connector toward the
 *      centre, and one bright orb glides along the arc and back with an ease-in/ease-out curve.
 *   3. IDLE LIFE (CSS): pillars float gently, the centre card gives off a slow pulse ring, the dotted
 *      lines march toward the centre, and the robot and the people glide toward each other (see TrustHands.jsx).
 * Everything pauses when the diagram is off screen or the visitor prefers reduced motion.
 *
 * Positions come from data/trustOrbit.js, so the same component draws the wide and the phone layout.
 */

const ICONS = { lock: Lock, scale: Scale, search: Search, shield: ShieldCheck, users: Users }
const ORANGE = '#ff7a1a'
const NAVY = '#0b1530'
const GREY = '#9aa1b5'
const EASE = '0.45 0 0.55 1;0.45 0 0.55 1'

/** A smooth S-curve that leaves `s` going up/down and arrives at `e` going up/down. */
const vCurve = (s, e) => {
  const m = (s.y + e.y) / 2
  return `M${s.x} ${s.y} C${s.x} ${m} ${e.x} ${m} ${e.x} ${e.y}`
}
/** Same idea, but leaving and arriving sideways. */
const hCurve = (s, e) => {
  const m = (s.x + e.x) / 2
  return `M${s.x} ${s.y} C${m} ${s.y} ${m} ${e.y} ${e.x} ${e.y}`
}

export default function TrustOrbit({ layout, className = '' }) {
  const ref = useRef(null)
  // gradient ids must be unique per SVG: the wide and the phone diagram are both on the page (one is display:none)
  const uid = useId().replace(/:/g, '')
  const run = useSvgAnimation(ref)
  const { vb, crop, nodes, arcPath, labelSize, center: c, cards, hands, art, k } = layout
  const top = c.y - c.h / 2
  const bottom = c.y + c.h / 2
  const left = c.x - c.w / 2
  const right = c.x + c.w / 2

  // --- the dotted connectors (each one is also the path its travelling dots follow) ---
  const links = [
    ...nodes.map((n, i) => ({
      id: n.id, color: GREY, d: vCurve({ x: n.x, y: n.y + n.r }, { x: c.x + (i - 2) * c.w * 0.19, y: top }), dur: 3.4 + (i % 3) * 0.5,
    })),
    ...cards.map((k, i) => {
      const leftSide = k.side === 'left'
      const s = { x: k.x + (leftSide ? k.w / 2 : -k.w / 2), y: k.y }
      if (k.id === 'human') {
        const e = { x: c.x - c.w * 0.25, y: bottom }
        return { id: k.id, color: ORANGE, d: `M${s.x} ${s.y} C${s.x + 70} ${s.y} ${e.x} ${e.y + 70} ${e.x} ${e.y}`, dur: 4 }
      }
      const e = { x: leftSide ? left : right, y: c.y + c.h * 0.06 }
      return { id: k.id, color: ORANGE, d: hCurve(s, e), dur: 3 + i * 0.4 }
    }),
    { id: 'hands', color: ORANGE, d: `M${c.x} ${bottom} L${hands.x} ${hands.y - 30 * k}`, dur: 2.6 },
  ]

  const iconBox = c.w * 0.4

  return (
    <svg
      ref={ref} viewBox={`0 ${crop} ${vb[0]} ${vb[1] - crop}`} role="img"
      aria-label="AI Trust: Secure, Fair, Transparent, Reliable and Responsible pillars connect to AI Trust while a robot reaches toward a woman standing with two other people"
      className={`to-svg ${run ? '' : 'is-paused'} ${className}`}
    >
      <defs>
        <radialGradient id={`to-halo-${uid}`}>
          <stop offset="0" stopColor="#ffb066" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffb066" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`to-navy-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d2748" />
          <stop offset="1" stopColor="#0b1530" />
        </linearGradient>
        <linearGradient id={`to-ring-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffb066" />
          <stop offset="1" stopColor="#ff7a1a" />
        </linearGradient>
      </defs>

      {/* soft warm light behind everything */}
      <ellipse cx={c.x} cy={c.y - 10} rx={vb[0] * 0.38} ry={vb[1] * 0.3} fill={`url(#to-halo-${uid})`} opacity=".5" />

      {/* the arc: a faint glow underneath, then the orange line that draws itself */}
      <path d={arcPath} fill="none" stroke="#ffb066" strokeOpacity=".22" strokeWidth={vb[0] > 500 ? 14 * k : 9} strokeLinecap="round" pathLength="1" className="to-draw" />
      <path d={arcPath} fill="none" stroke={ORANGE} strokeWidth={vb[0] > 500 ? 4 * k : 3} strokeLinecap="round" pathLength="1" className="to-draw" />

      {/* dotted connectors that march toward the centre, with dots travelling along them */}
      <g className="to-fade" style={{ '--dl': '1.5s' }}>
        {links.map((l) => (
          <path key={l.id} d={l.d} fill="none" stroke={l.color} strokeOpacity={l.color === ORANGE ? 0.85 : 0.7} strokeWidth={vb[0] > 500 ? 2.4 * k : 2} strokeDasharray="1 7" strokeLinecap="round" className="to-march" />
        ))}
        {links.map((l, i) => (
          <FlowDot key={l.id} d={l.d} color={ORANGE} dur={l.dur} begin={0.4 + i * 0.35} r={vb[0] > 500 ? 3.4 * k : 2.6} />
        ))}
      </g>

      {/* the bright orb gliding along the arc and back */}
      <g className="to-fade" style={{ '--dl': '2s' }}>
        <g>
          <circle r={vb[0] > 500 ? 20 * k : 13} fill="#ffb066" opacity=".22" />
          <circle r={vb[0] > 500 ? 9 * k : 6} fill={ORANGE} />
          <circle r={vb[0] > 500 ? 3.6 * k : 2.4} fill="#fff" />
          <animateMotion dur="9s" repeatCount="indefinite" path={arcPath} keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="spline" keySplines={EASE} />
        </g>
      </g>

      {/* robot hand and human hand */}
      <g className="to-fade" style={{ '--dl': '1.4s' }}>
        <TrustHands art={art} x={hands.x} y={hands.y} k={k} uid={uid} />
      </g>

      {/* side cards */}
      {cards.map((k, i) => {
        const Icon = ICONS[k.icon]
        const s = k.w * 0.3
        return (
          <g key={k.id} className="to-pop" style={{ '--i': 5 + i }}>
            <g className="to-float" style={{ '--i': i + 2 }}>
              <rect x={k.x - k.w / 2 - 6} y={k.y - k.h / 2 - 6} width={k.w + 12} height={k.h + 12} rx={26} fill={`url(#to-halo-${uid})`} opacity=".7" />
              <rect x={k.x - k.w / 2} y={k.y - k.h / 2} width={k.w} height={k.h} rx={22} fill="#fff" stroke="#ffd9bd" strokeWidth="1.5" />
              <Icon x={k.x - s / 2} y={k.y - k.h * 0.3} width={s} height={s} color={ORANGE} strokeWidth={1.7} />
              <text x={k.x} y={k.y + k.h * 0.3} textAnchor="middle" fontSize={labelSize + 1} fontWeight="700" fill={NAVY}>{k.label}</text>
            </g>
          </g>
        )
      })}

      {/* the five pillars on the arc */}
      {nodes.map((n, i) => {
        const Icon = ICONS[n.icon]
        const s = n.r * 0.62
        return (
          <g key={n.id} className="to-pop" style={{ '--i': i }}>
            <g className="to-float" style={{ '--i': i }}>
              <circle cx={n.x} cy={n.y} r={n.r + 12} fill={`url(#to-halo-${uid})`} />
              <circle cx={n.x} cy={n.y} r={n.r} fill="#fff" stroke={`url(#to-ring-${uid})`} strokeWidth={vb[0] > 500 ? 2.5 * k : 2} />
              <Icon x={n.x - s / 2} y={n.y - n.r * 0.64} width={s} height={s} color={NAVY} strokeWidth={1.8} />
              <text x={n.x} y={n.y + n.r * 0.5} textAnchor="middle" fontSize={labelSize} fontWeight="700" fill={NAVY}>{n.label}</text>
            </g>
          </g>
        )
      })}

      {/* the dark "AI Trust" card */}
      <g className="to-pop" style={{ '--i': 8 }}>
        <rect x={left - 10} y={top - 10} width={c.w + 20} height={c.h + 20} rx={40} fill={`url(#to-halo-${uid})`} />
        <rect x={left} y={top} width={c.w} height={c.h} rx={c.w * 0.16} fill="none" stroke={ORANGE} strokeWidth="3" className="to-ring" />
        <rect x={left} y={top} width={c.w} height={c.h} rx={c.w * 0.16} fill={`url(#to-navy-${uid})`} stroke="#ff9a4d" strokeOpacity=".7" strokeWidth="2" />
        <Shield x={c.x - iconBox / 2} y={top + c.h * 0.12} width={iconBox} height={iconBox} color={ORANGE} strokeWidth={1.6} />
        <Handshake x={c.x - iconBox * 0.25} y={top + c.h * 0.12 + iconBox * 0.27} width={iconBox * 0.5} height={iconBox * 0.5} color="#ffb066" strokeWidth={1.8} />
        <text x={c.x} y={bottom - c.h * 0.14} textAnchor="middle" fontSize={c.w * 0.14} fontWeight="800" fill="#fff">{c.label}</text>
      </g>

    </svg>
  )
}
