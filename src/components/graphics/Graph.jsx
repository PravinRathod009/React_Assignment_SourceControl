import { useRef } from 'react'
import Icon from '../ui/Icon'
import FlowDot from './FlowDot'
import { useSvgAnimation } from '../../hooks/useSvgAnimation'

// card colours: `box` = card fill, `chip` = circle behind the icon, `ink` = icon colour, `label` = text colour
const TONES = {
  plain: { box: 'rgb(var(--surface))', stroke: 'rgb(var(--line))', ink: 'rgb(var(--muted))', chip: 'rgb(var(--sand))', label: 'rgb(var(--ink))' },
  gold: { box: '#fdf1d6', stroke: '#ecc977', ink: '#a8741a', chip: '#f6dfa6', label: '#5b3d08' },
  dark: { box: '#0b1530', stroke: '#0b1530', ink: '#e0b24a', chip: 'rgba(255,255,255,.1)', label: '#ffffff' },
  red: { box: '#ffe9ec', stroke: '#f3a6b0', ink: '#cf3b52', chip: '#ffd3d9', label: '#7a1f2e' },
  green: { box: '#e6f6ec', stroke: '#9fd8b5', ink: '#2c8a55', chip: '#c9ecd8', label: '#1f5a39' },
}
const EDGE = { gold: '#e0b24a', gray: '#b9bfcc', green: '#5fc08a', red: '#ee8b9a', violet: '#a99bd8' }

function path(a, b, dir) {
  if (Math.abs(a.x - b.x) < 1 || Math.abs(a.y - b.y) < 1) return `M${a.x} ${a.y}L${b.x} ${b.y}`
  if (dir === 'h') { const mx = (a.x + b.x) / 2; return `M${a.x} ${a.y}C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}` }
  const my = (a.y + b.y) / 2
  return `M${a.x} ${a.y}C${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}`
}

/** Size of a node card: wide enough for its label, tall enough for icon + label. */
function cardSize(n, ns, fs) {
  const s = n.size ? n.size * (ns / 40) : ns
  return { s, w: Math.max(s * 1.15, n.label.length * fs * 0.58 + 18), h: s * 1.3 }
}

/**
 * Data-driven SVG graph.
 *   nodes: [{id, x, y, label, icon, tone, size}]     edges: [{from, to, color, dir, label, flow, dur}]
 * Every edge is a dashed line whose dashes march in the flow direction (CSS .edge) and carries small dots that
 * travel from `from` to `to` (<FlowDot/>). Edges marked `flow` carry two dots, others one.
 */
export default function Graph({ nodes, edges, viewBox, title, className = '', fs = 9, efs = 8, ns = 40 }) {
  const ref = useRef(null)
  const run = useSvgAnimation(ref) // dots only move while this graph is on screen
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))

  return (
    <svg ref={ref} viewBox={viewBox} role="img" aria-label={title} className={`h-auto w-full ${run ? '' : 'is-paused'} ${className}`}>
      <title>{title}</title>
      {edges.map((e, i) => {
        const a = byId[e.from], b = byId[e.to]
        const d = path(a, b, e.dir)
        const c = EDGE[e.color || 'gray']
        const dur = e.dur || 4 + (i % 3) * 0.7
        const dots = e.flow ? 2 : 1
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={c} strokeWidth="1.3" className="edge" opacity=".85" />
            {Array.from({ length: dots }, (_, k) => (
              <FlowDot key={k} d={d} color={c} dur={dur} begin={(i % 4) * 0.45 + k * (dur / dots)} />
            ))}
            {e.label && (
              <text x={(a.x + b.x) / 2 + 6} y={(a.y + b.y) / 2 + 3} fontSize={efs} fill="rgb(var(--muted))" fontWeight="500" stroke="rgb(var(--surface))" strokeWidth="3" paintOrder="stroke">{e.label}</text>
            )}
          </g>
        )
      })}
      {nodes.map((n) => {
        const t = TONES[n.tone || 'plain']
        const { s, w, h } = cardSize(n, ns, fs)
        const is = s * 0.36 // icon size
        return (
          <g key={n.id} transform={`translate(${n.x - w / 2} ${n.y - h / 2})`}>
            <rect width={w} height={h} rx={h * 0.3} fill={t.box} stroke={t.stroke} strokeWidth="1.2" />
            <circle cx={w / 2} cy={h * 0.37} r={s * 0.3} fill={t.chip} />
            <g transform={`translate(${w / 2 - is / 2} ${h * 0.37 - is / 2})`} style={{ color: t.ink }}><Icon name={n.icon} size={is} /></g>
            <text x={w / 2} y={h * 0.85} textAnchor="middle" fontSize={fs} fontWeight="600" fill={t.label}>{n.label}</text>
          </g>
        )
      })}
    </svg>
  )
}
