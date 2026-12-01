// Faux product windows for the "Entry points" cards.
import { useRef } from 'react'
import FlowDot from './FlowDot'
import { useSvgAnimation } from '../../hooks/useSvgAnimation'

const Chrome = ({ children }) => (
  <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
    <div className="flex items-center gap-1.5 border-b border-line bg-sand px-3 py-2">
      <i className="h-2 w-2 rounded-full bg-[#ff5f57]" /><i className="h-2 w-2 rounded-full bg-[#febc2e]" /><i className="h-2 w-2 rounded-full bg-[#28c840]" />
    </div>
    <div className="flex h-40 sm:h-44">{children}</div>
  </div>
)
const Side = () => (
  <div className="w-[22%] space-y-2 bg-[#0b1530] p-3">
    <i className="block h-1.5 w-8 rounded bg-goldsoft" />
    {[70, 55, 62, 48].map((w, i) => <i key={i} className="block h-1 rounded bg-white/25" style={{ width: `${w}%` }} />)}
  </div>
)

export function CanvasMock() {
  return (
    <Chrome>
      <Side />
      <div className="flex flex-1 gap-3 bg-page p-3">
        <div className="flex-1 space-y-2.5">
          {[90, 70, 80, 60].map((w, i) => <i key={i} className={`block h-1.5 rounded ${i === 2 ? 'bg-goldsoft' : 'bg-line'}`} style={{ width: `${w}%` }} />)}
          <i className="mt-3 block h-1.5 w-1/2 rounded bg-line" />
        </div>
        <div className="flex w-[42%] items-end gap-1.5 rounded-lg bg-sand p-3">
          {[35, 55, 45, 78, 100].map((h, i) => (
            <i key={i} className="flex-1 rounded-t origin-bottom animate-pop" style={{ height: `${h}%`, background: i === 4 ? '#c99a3a' : '#e8c777', animationDelay: `${i * 90}ms` }} />
          ))}
        </div>
      </div>
    </Chrome>
  )
}

export function GatewayMock() {
  const ref = useRef(null)
  const run = useSvgAnimation(ref) // dots only move while visible
  return (
    <Chrome>
      <Side />
      <div className="flex flex-1 flex-col gap-3 bg-page p-3">
        <div className="relative flex flex-1 items-center justify-center rounded-lg bg-sand">
          <svg ref={ref} viewBox="0 0 200 70" className={`h-full w-full ${run ? '' : 'is-paused'}`}>
            {/* request in → gateway → three outcomes (allowed, allowed, blocked) */}
            <path d="M20 35 H84" stroke="#e0b24a" strokeWidth="1.2" className="edge" />
            <path d="M116 35 C140 35 140 16 168 16" stroke="#9fd8b5" strokeWidth="1.2" fill="none" className="edge" />
            <path d="M116 35 H168" stroke="#9fd8b5" strokeWidth="1.2" fill="none" className="edge" />
            <path d="M116 35 C140 35 140 54 168 54" stroke="#f0a9b3" strokeWidth="1.2" fill="none" className="edge" />
            <circle cx="20" cy="35" r="4" fill="#e0b24a" /><rect x="84" y="25" width="32" height="20" rx="6" fill="#0b1530" />
            <circle cx="170" cy="16" r="4" fill="#9fd8b5" /><circle cx="170" cy="35" r="4" fill="#9fd8b5" /><circle cx="170" cy="54" r="4" fill="#f3a6b0" />
            {/* the moving dots */}
            <FlowDot d="M20 35 H84" color="#e0b24a" dur={2.2} begin={0} r={2.2} />
            <FlowDot d="M20 35 H84" color="#e0b24a" dur={2.2} begin={1.1} r={2.2} />
            <FlowDot d="M116 35 C140 35 140 16 168 16" color="#4fb87f" dur={2} begin={0.5} r={2.2} />
            <FlowDot d="M116 35 H168" color="#4fb87f" dur={2.4} begin={1} r={2.2} />
            <FlowDot d="M116 35 C140 35 140 54 168 54" color="#ee8b9a" dur={2.6} begin={1.5} r={2.2} />
          </svg>
        </div>
        {[['bg-emerald-400', 'w-3/5'], ['bg-emerald-400', 'w-2/5'], ['bg-rose-400', 'w-1/3']].map(([c, w], i) => (
          <div key={i} className="flex items-center gap-2"><i className="h-1.5 w-1/4 rounded bg-line" /><i className={`h-1.5 rounded ${c} ${w}`} /></div>
        ))}
      </div>
    </Chrome>
  )
}
